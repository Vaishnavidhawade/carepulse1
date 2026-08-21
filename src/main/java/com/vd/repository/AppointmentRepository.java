package com.vd.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vd.entity.Appointment;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

}