package com.eventgen.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.eventgen.entity.UserDetails;

public interface UserDetailsRepository extends JpaRepository<UserDetails, Long>{

	@Query("SELECT d FROM UserDetails d JOIN d.user u WHERE u.email =:email")
	Optional<UserDetails> findByEmail(@Param("email") String email);
}
