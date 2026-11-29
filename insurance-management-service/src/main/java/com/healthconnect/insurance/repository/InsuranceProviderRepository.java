
package com.healthconnect.insurance.repository;

import com.healthconnect.insurance.model.InsuranceProvider;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InsuranceProviderRepository
        extends JpaRepository<InsuranceProvider, Long> {
}
