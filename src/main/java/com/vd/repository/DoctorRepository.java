package com.vd.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vd.entity.Doctor;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {

}