package EmailAssistant.emailAssistant.controllers;

import EmailAssistant.emailAssistant.Services.EmailGeneratorService;
import EmailAssistant.emailAssistant.utils.EmailRequestFormat;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*", allowedHeaders = "*")
@RestController
@RequestMapping("/api/email")
@AllArgsConstructor
public class EmailGeneratorController {

    private EmailGeneratorService emailGeneratorService;

    @PostMapping("/generate")
    public ResponseEntity<String>generateEmail(@RequestBody EmailRequestFormat emailRequestFormat){
         String response=emailGeneratorService.generateEmailReply(emailRequestFormat);
        return ResponseEntity.ok(response);
    }

}
