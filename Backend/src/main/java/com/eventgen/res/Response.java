package com.eventgen.res;

public class Response {
	
	private String msg;
	
	private String status;

	public Response() {
		
	}

	public Response(String msg, String status) {
		
		this.msg = msg;
		this.status = status;
	}

	public String getMsg() {
		return msg;
	}

	public void setMsg(String msg) {
		this.msg = msg;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}
	
	

}
