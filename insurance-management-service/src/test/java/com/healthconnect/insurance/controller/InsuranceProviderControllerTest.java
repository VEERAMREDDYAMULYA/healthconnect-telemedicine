
package com.healthconnect.insurance.controller;

import com.healthconnect.insurance.model.InsuranceProvider;
import com.healthconnect.insurance.repository.InsuranceProviderRepository;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class InsuranceProviderControllerTest {

    @Mock
    private InsuranceProviderRepository repository;

    @InjectMocks
    private InsuranceProviderController controller;

    @Test
    void getAllProvidersTest() {
        List<InsuranceProvider> providers =
                List.of(new InsuranceProvider(), new InsuranceProvider());

        when(repository.findAll()).thenReturn(providers);

        List<InsuranceProvider> result = controller.getAllProviders();

        assertEquals(2, result.size());
        verify(repository).findAll();
    }

    @Test
    void getProviderByIdTest() {
        InsuranceProvider provider = new InsuranceProvider();
        provider.setId(1L);
        provider.setProviderName("MediCare Insurance");

        when(repository.findById(1L)).thenReturn(Optional.of(provider));

        ResponseEntity<InsuranceProvider> response =
                controller.getProviderById(1L);

        assertEquals(200, response.getStatusCode().value());
        assertNotNull(response.getBody());
        assertEquals("MediCare Insurance",
                response.getBody().getProviderName());
    }

    @Test
    void getProviderByIdNotFoundTest() {
        when(repository.findById(99999L)).thenReturn(Optional.empty());

        ResponseEntity<InsuranceProvider> response =
                controller.getProviderById(99999L);

        assertEquals(404, response.getStatusCode().value());
        assertNull(response.getBody());
    }

    @Test
    void createProviderTest() {
        InsuranceProvider provider = new InsuranceProvider();
        provider.setId(99L);
        provider.setProviderName("New Insurance");

        InsuranceProvider savedProvider = new InsuranceProvider();
        savedProvider.setId(1L);
        savedProvider.setProviderName("New Insurance");

        when(repository.save(any(InsuranceProvider.class)))
                .thenReturn(savedProvider);

        InsuranceProvider response = controller.createProvider(provider);

        assertEquals(1L, response.getId());
        assertEquals("New Insurance", response.getProviderName());
        assertNull(provider.getId());

        verify(repository).save(provider);
    }

    @Test
    void updateProviderTest() {
        InsuranceProvider provider = new InsuranceProvider();
        provider.setProviderName("Updated Insurance");

        when(repository.existsById(1L)).thenReturn(true);
        when(repository.save(any(InsuranceProvider.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        ResponseEntity<InsuranceProvider> response =
                controller.updateProvider(1L, provider);

        assertEquals(200, response.getStatusCode().value());
        assertEquals(1L, provider.getId());
        assertEquals("Updated Insurance",
                response.getBody().getProviderName());

        verify(repository).save(provider);
    }

    @Test
    void updateProviderNotFoundTest() {
        InsuranceProvider provider = new InsuranceProvider();

        when(repository.existsById(99999L)).thenReturn(false);

        ResponseEntity<InsuranceProvider> response =
                controller.updateProvider(99999L, provider);

        assertEquals(404, response.getStatusCode().value());
        verify(repository, never()).save(any(InsuranceProvider.class));
    }

    @Test
    void deleteProviderTest() {
        when(repository.existsById(1L)).thenReturn(true);

        ResponseEntity<Void> response = controller.deleteProvider(1L);

        assertEquals(204, response.getStatusCode().value());
        verify(repository).deleteById(1L);
    }

    @Test
    void deleteProviderNotFoundTest() {
        when(repository.existsById(99999L)).thenReturn(false);

        ResponseEntity<Void> response =
                controller.deleteProvider(99999L);

        assertEquals(404, response.getStatusCode().value());
        verify(repository, never()).deleteById(99999L);
    }
}
