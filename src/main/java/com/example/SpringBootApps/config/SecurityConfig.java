package com.example.SpringBootApps.config;

import com.example.SpringBootApps.filter.JwtFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    @Bean
    SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http.csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth
                .requestMatchers(
                    "/login","/register",
                    "/login.html","/register.html",
                    "/index.html","/index.css","/app.js","/stocks.html","/stocks.js"
                ).permitAll()

                // Allow users to GET stock (view only)
                .requestMatchers(HttpMethod.GET, "/api/stocks/**").hasAnyRole("USER","MANAGER")

                // Keep manager-only for POST/PUT/DELETE
                .requestMatchers("/api/**").hasRole("MANAGER")

                .anyRequest().authenticated()
            )
            .addFilterBefore(new JwtFilter(), UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
