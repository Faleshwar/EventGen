package com.eventgen.service.impl;

import java.io.IOException;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.eventgen.exception.ImageException;

@Service
public class CloudinaryService {
	
	@Value("${cloudinary.url}")
	private String cloudinaryUrl;
	
	private static final Logger log = LoggerFactory.getLogger(CloudinaryService.class);

	public CloudinaryService() {
		
	}
	
	public String uploadImage(MultipartFile file) {
		Cloudinary cloudinary = new Cloudinary(cloudinaryUrl);
		Map obj;
		Map params1 = ObjectUtils.asMap("use_filename", true, "unique_name", true, "overrite", false);
		try {
			log.info("Uploading image to Cloudinary: {}", file.getName());
			obj = cloudinary.uploader().upload(file.getBytes(), params1);
			log.info("Image uploaded successfully: {}", file.getName());
		} catch (IOException ex) {
			log.error("Failed to upload image on Cloudinary: {}", file.getName());
			ex.printStackTrace();
			throw new ImageException("Image could not uploaded");
		}

		return obj.get("secure_url").toString();
	}
	
	public void deleteImage(String publicId) {
		Cloudinary cloudinary = new Cloudinary(cloudinaryUrl);
		Map obj = null;
		Map params1 = ObjectUtils.asMap("use_filename", true, "unique_name", true, "overrite", false);
		try {
			log.info("Deleting image grom Cloudinary: {}", publicId);
			obj = cloudinary.uploader().destroy(publicId, params1);
			log.info("Image deleted successfully: {}", publicId);
		} catch (IOException ex) {
			log.error("Failed to delete image from Cloudinary: {}", publicId, ex);
			throw new ImageException("Image could not deleted");
		}
	}

}
