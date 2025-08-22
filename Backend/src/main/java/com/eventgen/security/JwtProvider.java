package com.eventgen.security;


import java.util.Date;
import java.util.function.Function;

import javax.crypto.SecretKey;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtProvider {
	
	private String secretKey = "jgjsgjsjg5827628588ajjafafah2u5uafr7572fannmnvnnzfjhafhajfmvnzmvnauqr77mCMfjaj";
	
	public JwtProvider() {
//		KeyGenerator generator;
//		try {
//			generator = KeyGenerator.getInstance("HmacSHA256");
//			SecretKey tempSecretKey = generator.generateKey();
//		secretKey = Base64.getEncoder().encodeToString(tempSecretKey.getEncoded());
//		System.out.println(secretKey);
//		} catch (NoSuchAlgorithmException e) {
//			throw new RuntimeException("Generating secret key failed");
//		}
		
	}
	

	public String generateToken(String email, String role) {
		
		return Jwts.builder()
				.subject(email)
				.claim("role", role)
				.issuedAt(new Date())
				.expiration(new Date(System.currentTimeMillis()+ 1000*10*60*60))
				.signWith(getKey())
				.compact();
	}
	
	
	private SecretKey getKey() {
		byte[] bytes = Decoders.BASE64.decode(secretKey);
		return Keys.hmacShaKeyFor(bytes);
	}


	public String extractEmail(String token) {
		return extractClaims(token, Claims::getSubject);
	}
	
	private boolean isTokenExpired(String token) {
		return extractExpiration(token).before(new Date());
	}
	
	private Date extractExpiration(String token) {
		return extractClaims(token, Claims::getExpiration);
	}


	public boolean validateToken(String token, UserDetails userDetails) {
		return extractEmail(token).equals(userDetails.getUsername()) && !isTokenExpired(token);
	}
	
	private <T> T extractClaims(String token, Function<Claims, T> claimResolver) {
		final Claims claims = extractAllClaims(token);
		return claimResolver.apply(claims);
	}


	private Claims extractAllClaims(String token) {
		
		return Jwts.parser()
				.verifyWith(getKey())
				.build()
				.parseSignedClaims(token)
				.getPayload();
	}
}
