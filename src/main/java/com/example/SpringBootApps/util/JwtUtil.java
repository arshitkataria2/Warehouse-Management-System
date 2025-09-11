package com.example.SpringBootApps.util;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import java.util.Date;
import java.security.Key;
import java.util.Base64;

public class JwtUtil {

    private static final String SECRET = "mySuperSecretKeyForJWT1234567890"; // fixed secret
    private static final long EXPIRATION = 1000 * 60 * 60; // 1 hour
    private static final Key key = Keys.hmacShaKeyFor(SECRET.getBytes());

    public static String generateToken(String username){
        return Jwts.builder()
                .setSubject(username)
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION))
                .signWith(key)
                .compact();
    }

    public static void validateToken(String token){
        Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token);
    }

    public static String extractUsername(String token){
        return Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(token).getBody().getSubject();
    }
}
