// src/main/java/com/example/stage2025/controller/AddressController.java
package com.example.stage2025.controller;

import com.example.stage2025.dto.AddressDto;
import com.example.stage2025.service.AddressService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.security.core.Authentication;
import com.example.stage2025.security.JwtUtils;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/addresses")
@RequiredArgsConstructor
public class AddressController {

    private final AddressService addressService;
    private final JwtUtils jwtUtils;

    // Helper to get client ID from auth
    private Long getClientId(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.replace("Bearer ", "");
            return jwtUtils.getUserId(token);
        }
        return null;
    }

    /** 1. Create address for current client */
    @PostMapping
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<AddressDto> createAddress(HttpServletRequest request, @RequestBody AddressDto dto) {
        Long clientId = getClientId(request);
        AddressDto created = addressService.createAddress(clientId, dto);
        return ResponseEntity.ok(created);
    }

    /** 2. Get all addresses for current client */
    @GetMapping
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<List<AddressDto>> listAddresses(HttpServletRequest request) {
        Long clientId = getClientId(request);
        List<AddressDto> list = addressService.getAddressesByClientId(clientId);
        return ResponseEntity.ok(list);
    }

    /** 3. Update address */
    @PutMapping("/{addressId}")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<AddressDto> updateAddress(@PathVariable Long addressId, @RequestBody AddressDto dto) {
        AddressDto updated = addressService.updateAddress(addressId, dto);
        return ResponseEntity.ok(updated);
    }

    /** 4. Delete address */
    @DeleteMapping("/{addressId}")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<?> deleteAddress(@PathVariable Long addressId) {
        addressService.deleteAddress(addressId);
        return ResponseEntity.noContent().build();
    }
}
