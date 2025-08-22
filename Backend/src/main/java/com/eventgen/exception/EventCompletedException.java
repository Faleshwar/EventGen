package com.eventgen.exception;

public class EventCompletedException extends RuntimeException{

	public EventCompletedException() {
		super("Event is already comleted");
	}

}
