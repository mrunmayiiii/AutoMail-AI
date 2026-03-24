package EmailAssistant.emailAssistant.Services;

import EmailAssistant.emailAssistant.utils.EmailRequestFormat;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

@Service
public class EmailGeneratorService {

    private final WebClient webClient;
    private final String apiKey;

    public EmailGeneratorService(WebClient.Builder webClientBuilder,
                                 @Value("${gemini.api.url}") String baseUrl,
                                 @Value("${gemini.api.key}") String geminiApiKey) {
        this.webClient = webClientBuilder.baseUrl(baseUrl).build() ;
        this.apiKey = geminiApiKey;
    }

    public String generateEmailReply(EmailRequestFormat emailRequestFormat) {



        /// Build prompt
        String prompt=buildPromt(emailRequestFormat);
        /// prepare raw JSON body
        String requestBody = String.format("""
                {
                    "contents": [
                      {
                        "parts": [
                          {
                            "text": "%s"
                          }
                        ]
                      }
                    ]
                  }
                """,prompt);

        /// send request --> rest client is needed -->for spring web client
        String response = webClient.post()
                .uri(uriBuilder -> uriBuilder.path("/v1beta/models/gemini-2.5-flash-lite:generateContent")
                        .build())
                .header("x-goog-api-key",apiKey)
                .header("Content-Type","application/json")
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();


        /// Extract Response
        return extractResponseContent(response);


    }

    private String extractResponseContent(String response) {
        try{
            /// /objectMapper->to read json nodes
            ObjectMapper mapper=new ObjectMapper();
            JsonNode root = mapper.readTree(response);
            return root.path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();

        } catch (Exception e) {
            throw new RuntimeException(e);
        }

    }

    private String buildPromt(EmailRequestFormat emailRequestFormat) {
            StringBuilder prompt = new StringBuilder();
            prompt.append("Generate a professional email reply for the following email:");
            if(emailRequestFormat.getTone()!=null && !emailRequestFormat.getTone().isEmpty()){
                prompt.append("Use a").append(emailRequestFormat.getTone()).append(" tonr. ");
                //ex; use casual tone
            }
            prompt.append("Original Email: \n").append(emailRequestFormat.getEmailContent());
            return prompt.toString();
    }
}
