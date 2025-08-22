package com.eventgen;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class EventGenApplicationTests {
	

	@Autowired
	MockMvc mvc;
	

	@Test
	public void testCreateEventAsOrganizer() throws Exception {
		
		String eventJsonString = """
				{
				"title": "Tech Conference",
				"description": "Spring Boot Conference",
				"location": "Hydrabad",
				"date":"2025-09-15",
				"time":"10:00",
				"totalSeats": 100,
				"price": 500
				}
				""";
		
		mvc.perform(post("http://locallhost:8080/organizer/event")
				.contentType(org.springframework.http.MediaType.APPLICATION_JSON)
				.content(eventJsonString)
				.header("Authorization", "Bearer eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJyYWtlc2hAMjMxZ21haWwuY29tIiwicm9sZSI6IlJPTEVfT1JHQU5JWkVSIiwiaWF0IjoxNzU1MzIwNjA5LCJleHAiOjE3NTUzNTY2MDl9.rARrPR2P0JN2EYOUumhezqqBsJlSZ1yZS4PYKAiF2eRSFM1h4O2bar-Ds-B88N_V"))
		.andExpect(status().isCreated());
	}
	
	@Test
	void testUserBookingEvent() throws Exception {
		mvc.perform(post("http://localhost:8080/user/booking/47")
				.header("Authorization", "Bearer eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJoYXJyeUBnbWFpbC5jb20iLCJyb2xlIjoiUk9MRV9VU0VSIiwiaWF0IjoxNzU1MzIzMTYwLCJleHAiOjE3NTUzNTkxNjB9.qYFWtSC149cA2b8a3csKEgj0Vs9m6_dPXM2V65W_OBntVbJa7RkfbwrmwmGrgtCJ")
				.content("""
						{"tickets":5}
						""")
				.contentType(MediaType.APPLICATION_JSON)
				).andExpect(status().isOk());
	}
	
	@Test
	void testUauthorizedUserCreatingEvent() throws Exception {
		String eventJsonString = """
				{
				"title": "Tech Conference",
				"description": "Spring Boot Conference",
				"location": "Hydrabad",
				"date":"2025-09-15",
				"time":"10:00",
				"totalSeats": 100,
				"price": 500
				}
				""";
		String normalUser = "eyJhbGciOiJIUzM4NCJ9.eyJzdWIiOiJoYXJyeUBnbWFpbC5jb20iLCJyb2xlIjoiUk9MRV9VU0VSIiwiaWF0IjoxNzU1MzIzMTYwLCJleHAiOjE3NTUzNTkxNjB9.qYFWtSC149cA2b8a3csKEgj0Vs9m6_dPXM2V65W_OBntVbJa7RkfbwrmwmGrgtCJ";
		mvc.perform(post("/organizer/event")
				.header("Authorization", normalUser)
				.content(eventJsonString)
				.contentType(MediaType.APPLICATION_JSON)
				).andExpect(status().isForbidden());
				
	
	}

	
	
	

}
