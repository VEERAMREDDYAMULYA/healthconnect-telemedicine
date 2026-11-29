package com.healthconnect.insurance.repository;

import com.healthconnect.insurance.model.InsuranceClaim;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InsuranceClaimRepository
        extends JpaRepository<InsuranceClaim, Long> {

}