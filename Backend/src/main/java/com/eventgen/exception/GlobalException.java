package com.eventgen.exception;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import com.eventgen.res.EventResponse;

@ControllerAdvice
public class GlobalException {

	@ExceptionHandler(EventNotFoundException.class)
	public ResponseEntity<EventResponse> handleEventNotfoundException(EventNotFoundException ex) {
		EventResponse response = new EventResponse();
		response.setStatus("Error");
		response.setMessage(ex.getMessage());
		return new ResponseEntity<EventResponse>(response, HttpStatus.NOT_FOUND);
	}
	
	@ExceptionHandler(EventCompletedException.class)
	public ResponseEntity<EventResponse> handleEventCompletedException(EventCompletedException ex) {
		EventResponse response = new EventResponse();
		response.setStatus("Error");
		response.setMessage(ex.getMessage());
		return new ResponseEntity<EventResponse>(response, HttpStatus.NOT_FOUND);
	}
	
	@ExceptionHandler(UserNotFoundException.class)
	public ResponseEntity<Map<String, String>> handleUserNotfoundException(UserNotFoundException ex) {
		HashMap<String, String> errorDetails = new HashMap<>();
		errorDetails.put("message", ex.getMessage());
		errorDetails.put("status", "failed");
		return new ResponseEntity<Map<String,String>>(errorDetails, HttpStatus.NOT_FOUND);
	}
	
	
	@ExceptionHandler(InvalidCredientialsException.class)
	public ResponseEntity<Map<String, String>> handleInvalidCredientialsException(InvalidCredientialsException ex) {
		HashMap<String, String> errorDetails = new HashMap<>();
		errorDetails.put("message", ex.getMessage());
		errorDetails.put("status", "failed");
		return new ResponseEntity<Map<String,String>>(errorDetails, HttpStatus.NOT_FOUND);
	}

	
	@ExceptionHandler(BookingException.class)
	public ResponseEntity<Map<String, String>> handleBookingException(BookingException ex){
		HashMap<String, String> errorDetails =new HashMap<>();
		errorDetails.put("message", ex.getMessage());
		errorDetails.put("status", "failed");
		return new ResponseEntity<Map<String,String>>(errorDetails, HttpStatus.CONFLICT);
	}
	
	@ExceptionHandler(UserDetailsException.class)
	public ResponseEntity<Map<String, String>> handleUserDetailsException(UserDetailsException ex){
		HashMap<String, String> errorDetails =new HashMap<>();
		errorDetails.put("message", ex.getMessage());
		errorDetails.put("status", "failed");
		return new ResponseEntity<Map<String,String>>(errorDetails, HttpStatus.CONFLICT);
	}
	
	
}
