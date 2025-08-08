// src/main/java/com/example/stage2025/controller/CartController.java
package com.example.stage2025.controller;

import com.example.stage2025.dto.CartDto;
import com.example.stage2025.dto.CartItemDto;
import com.example.stage2025.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import com.example.stage2025.security.JwtUtils;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;
    private final JwtUtils jwtUtils;

    // Helper to get client ID from JWT
    private Long getClientId(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.replace("Bearer ", "");
            return jwtUtils.getUserId(token);
        }
        return null;
    }

    /** 1. Get current user's cart */
    @GetMapping
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<CartDto> getCart(HttpServletRequest request) {
        Long clientId = getClientId(request);
        return ResponseEntity.ok(cartService.getCartByClientId(clientId));
    }

    /** 2. Add item to cart */
    @PostMapping("/add")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<CartDto> addItem(HttpServletRequest request, @RequestBody CartItemDto itemDto) {
        Long clientId = getClientId(request);
        return ResponseEntity.ok(cartService.addItemToCart(clientId, itemDto));
    }

    /** 3. Update item quantity */
    @PutMapping("/item/{cartItemId}")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<CartDto> updateQuantity(@PathVariable Long cartItemId, @RequestParam int quantity) {
        // You may want to check if the item belongs to the user's cart.
        return ResponseEntity.ok(cartService.updateItemQuantity(cartItemId, quantity));
    }

    /** 4. Remove item from cart */
    @DeleteMapping("/item/{cartItemId}")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<?> removeItem(@PathVariable Long cartItemId) {
        cartService.removeItemFromCart(cartItemId);
        return ResponseEntity.noContent().build();
    }

    /** 5. Clear all items from cart */
    @DeleteMapping("/clear")
    @PreAuthorize("hasRole('CLIENT')")
    public ResponseEntity<?> clearCart(HttpServletRequest request) {
        Long clientId = getClientId(request);
        cartService.clearCart(clientId);
        return ResponseEntity.noContent().build();
    }
}
