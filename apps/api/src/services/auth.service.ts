import bcrypt from "bcryptjs";
import { RegisterInput } from "../Validators/auth.validator.js";
import User from "../models/user.model.js";
import { createHash } from "crypto";
import RefreshSession from "../models/refreshSession.model.js";

const SALT_ROUNDS = 12;
const REFRESH_SESSION_DAYS = 7;

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: string;
  isEmailVerified: boolean;
  createdAt: Date;
}

function toPublicUser(user: {
  _id: unknown;
  name: string;
  email: string;
  role: string;
  isEmailVerified: boolean;
  createdAt: Date;
}): PublicUser {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    isEmailVerified: user.isEmailVerified,
    createdAt: user.createdAt,
  };
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

// register

export async function registerUser(input: RegisterInput) {
  const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);

  // Create the MongoDB user.
  // Role is assigned by the server, not the request.

  const user = await User.create({
    name: input.name,
    email: input.email,
    passwordHash,
  });

  return toPublicUser(user);
  //   never return the hashed password

  // return {
  //   id: user._id.toString(),
  //   name: user.name,
  //   email: user.email,
  //   role: user.role,
  //   isEmailVerified: user.isEmailVerified,
  //   createdAt: user.createdAt,
  // };
}

// login

export async function authenticateUser(
  email: string,
  password: string,
): Promise<PublicUser | null> {

  const normalizedEmail= email.trim().toLowerCase()
    // passwordHash has select: false in the User model.
  // Explicitly include it in this query.
  const user = await User.findOne({
    email: normalizedEmail,
  }).select("+passwordHash");

  if (!user || !user.isActive) {
    return null;
  }



  // prevent bcrypt from recieving undefined

  if(typeof user.passwordHash !=='string'|| user.passwordHash.length==0){
    console.error(
       "Login failed: passwordHash is missing for user:",
       user._id.toSting()
    )
    return null

  }


  const passwordMatch = await bcrypt.compare(password, user.passwordHash);

  if (!passwordMatch) {
    return null;
  }

  return toPublicUser(user);
}

// create refresh session

export async function saveRefreshSession(userId: string, refreshToken: string) {
  const expiresAt = new Date(
    Date.now() + REFRESH_SESSION_DAYS * 24 * 60 * 60 * 1000,
  );

  await RefreshSession.create({
    userId,
    tokenHash: hashToken(refreshToken),
    expiresAt,
  });
}

// rotate refresh session

export async function rotateRefreshSession(
  userId: string,
  oldToken: string,
  newToken: string,
): Promise<boolean> {
  const oldSession = await RefreshSession.findByIdAndUpdate(
    {
      userId,
      tokenHash: hashToken(oldToken),
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    },
    {
      $set: {
        revokedAt: new Date(),
      },
    },
    {
      new: true,
    },
  );

  if(!oldSession){

    return false
  }
  try{
    await saveRefreshSession(userId,newToken)
    return true
  }

  catch(error){
        // Revoke the old session permanently if rotation fails.
        throw error
  }
}

// REVOKE REFRESH SESSION

export async function revokeRefreshSession(refreshToken:string){

  await RefreshSession.updateOne(
    {
        tokenHash: hashToken(refreshToken),
        revokedAt: null,
    },
     {
      $set: {
        revokedAt: new Date(),
      },
    }
  )
}

// validate refresh session

export async function hasActiveRefreshSession(  userId: string,
  refreshToken: string){

const session= await RefreshSession.findOne({
  userId,
    tokenHash: hashToken(refreshToken),
    revokedAt: null,
    expiresAt: { $gt: new Date() },
})
  return session !== null;
}


