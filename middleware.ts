import { authMiddleware } from "@clerk/nextjs";
import { NextResponse } from 'next/server';


export default authMiddleware(
    
    {
        afterAuth: (auth, req) => {
                // handle users who aren't authenticated
                if (!auth.userId && !auth.isPublicRoute) {
                  const signInUrl = new URL('/sign-in', req.url)
                  signInUrl.searchParams.set('redirect_url', req.url)
                  return NextResponse.redirect(signInUrl)
                }}
        ,
        //routes on this array are open to any users but rutes not on this array are only open to authenticated users. 
        publicRoutes: ["/", "/about", "/sign-in", "/articles/:slug*", "/auth"]
    }
    );

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};