package com.pahaarsaathi.controller;

import com.pahaarsaathi.model.AuditLog;
import com.pahaarsaathi.model.District;
import com.pahaarsaathi.repository.DistrictRepository;
import com.pahaarsaathi.service.AuditService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasAnyRole('DISTRICT_ADMIN', 'SUPER_ADMIN')")
@Tag(name = "Administration & Audit", description = "Audit trail and district administrative management")
public class AdminController {

    @Autowired
    private AuditService auditService;

    @Autowired
    private DistrictRepository districtRepository;

    @GetMapping("/audit-logs")
    @Operation(summary = "Get audit logs of all alert dispatches, verifications, and system events")
    public ResponseEntity<List<AuditLog>> getAuditLogs() {
        return ResponseEntity.ok(auditService.getRecentLogs());
    }

    @GetMapping("/districts")
    @Operation(summary = "Get district management registry")
    public ResponseEntity<List<District>> getDistricts() {
        return ResponseEntity.ok(districtRepository.findAll());
    }
}
