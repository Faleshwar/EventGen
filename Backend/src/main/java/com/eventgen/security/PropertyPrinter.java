package com.eventgen.security;
import jakarta.servlet.http.HttpServletRequest;

public class PropertyPrinter {

    // @Value("${react.url}")
	// private String reactUrl;
	
	// @Value("${spring.datasource.url}")
	// private String dbUrl;

	public void printVariables(HttpServletRequest request){
		// System.out.println("Frontend url: "+reactUrl);
		// System.out.println("DB url: "+dbUrl);
		System.out.println("Print variable");
	}

}
