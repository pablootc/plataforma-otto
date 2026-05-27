package cl.utem.ottorobot.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import cl.utem.ottorobot.dto.KitFrontendView;
import cl.utem.ottorobot.dto.KitListPayload;
import cl.utem.ottorobot.service.CsvImportService;
import cl.utem.ottorobot.service.KitService;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(KitAdminController.class)
class KitAdminControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private KitService kitService;

    @MockBean
    private CsvImportService csvImportService;

    @Test
    @WithMockUser(roles = "ADMIN")
    void listKitsReturnsFrontendShape() throws Exception {
        when(kitService.listForAdmin(any(), any(), any()))
            .thenReturn(new KitListPayload(
                List.of(new KitFrontendView("RC-1201", "OTTO DIY", "Colegio Piloto", "prof@utem.cl", "Activo")),
                Map.of("total", 1L, "activo", 1L, "bodega", 0L, "mant", 0L)));

        mockMvc.perform(get("/api/admin/kits"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data.kits[0].id").value("RC-1201"))
            .andExpect(jsonPath("$.data.stats.total").value(1));
    }
}
