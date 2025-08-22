package com.eventgen.filter;

import java.io.IOException;
import java.util.List;

import org.springframework.stereotype.Component;

import jakarta.servlet.Filter;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.ServletRequest;
import jakarta.servlet.ServletResponse;
import jakarta.servlet.http.HttpServletRequest;

@Component
public class CorsLoggingFilter implements Filter{

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
                
                HttpServletRequest req = (HttpServletRequest) request;
                String origins = req.getHeader("Origin");
                String method = req.getMethod();
                String path = req.getRequestURI();

                System.out.println("Cors Filter - Method: "+method+ ", Path: "+ path+", Origin: "+origins);
                chain.doFilter(request, response);
    }


}
