package br.com.luxmotors.concessionaria.controller;

import br.com.luxmotors.concessionaria.dto.DashboardDtos;
import br.com.luxmotors.concessionaria.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/dashboard")
@RequiredArgsConstructor
public class AdminDashboardController {
    private final DashboardService dashboardService;

    @GetMapping
    public DashboardDtos.DashboardResponse dashboard() {
        return dashboardService.dashboard();
    }
}

