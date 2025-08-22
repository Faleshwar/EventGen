package com.eventgen.config;

import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.eventgen.filter.JwtFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
	
	private final JwtFilter jwtFilter;

	@Value("${react.url}")
	private String reactUrl;
	
	

	public SecurityConfig(JwtFilter jwtFilter) {
		
		this.jwtFilter = jwtFilter;
	}

	@Bean
	public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
		return http
				.cors(cors->cors.configurationSource(configuration()))
				.csrf(c->c.disable())
				.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)
				.authorizeHttpRequests(auth->
				auth.requestMatchers("/auth/**").permitAll()
				.requestMatchers(HttpMethod.GET, "/user/**").permitAll()
				.requestMatchers("/user/**").hasAnyRole("USER", "ORGANIZER", "ADMIN")
				.requestMatchers("/organizer/**").hasRole("ORGANIZER")
				.requestMatchers("/admin/**").hasRole("ADMIN")
				.anyRequest().authenticated())
				.sessionManagement(session->session
						.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
				.build();
				
	}
	
	@Bean
	public CorsConfigurationSource configuration() {
		 CorsConfiguration config = new CorsConfiguration();
		    config.setAllowedOrigins(List.of(reactUrl)); // Frontend origin
		    config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE"));
		    config.setAllowedHeaders(List.of("*"));
		    config.setAllowCredentials(true);

		    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
		    source.registerCorsConfiguration("/**", config);
		    System.out.println("Allowed Origins: "+ config.getAllowedOrigins());
		    return source;
	}
	
	@Bean
	public PasswordEncoder encoder() {
		return new BCryptPasswordEncoder();
	}
	

	
}
