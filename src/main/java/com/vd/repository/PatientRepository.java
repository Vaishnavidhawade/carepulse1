package com.vd.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vd.entity.Patient;

public interface PatientRepository extends JpaRepository<Patient, Long> {

}