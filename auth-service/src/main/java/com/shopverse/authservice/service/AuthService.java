package com.shopverse.authservice.service;

import com.shopverse.commonlib.dto.UserDTO;
import com.shopverse.commonlib.model.UserInfoDTO;
import com.shopverse.authservice.util.JwtUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

@Service
public class AuthService {

    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private JwtUtil jwtUtil;

    public String login(String email, String password) {
        String url = "http://user-service/users/email/" + email;
        String internalToken = jwtUtil.generateToken(email, "ROLE_SYSTEM");

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(internalToken);
        HttpEntity<?> entity = new HttpEntity<>(headers);

        try {
            log.info("Gửi yêu cầu lấy thông tin người dùng với email: {}", email);
            ResponseEntity<UserInfoDTO> response = restTemplate.exchange(
                    url,
                    HttpMethod.GET,
                    entity,
                    UserInfoDTO.class
            );

            log.info("Trạng thái phản hồi từ user-service: {}", response.getStatusCode());

            if (!response.getStatusCode().is2xxSuccessful() || response.getBody() == null) {
                log.warn("Không tìm thấy người dùng với email: {}", email);
                throw new RuntimeException("Email không tồn tại");
            }

            UserInfoDTO user = response.getBody();
            log.info("Mật khẩu từ service: {}", user.getPassword(), " ==== Mật khẩu nhập vào: {}", password);

            if (!password.equals(user.getPassword())) {
                log.warn("Mật khẩu không khớp cho email: {}", email);
                throw new RuntimeException("Sai mật khẩu");
            }

            String token = jwtUtil.generateToken(user.getEmail(), user.getRole());
            log.info("Đăng nhập thành công cho email: {}", email);
            return token;

        } catch (RestClientException e) {
            log.error("Lỗi khi gọi user-service: {}", e.getMessage(), e);
            throw new RuntimeException("Không thể kết nối tới user-service");
        } catch (Exception e) {
            log.error("Lỗi đăng nhập: {}", e.getMessage(), e);
            throw new RuntimeException("Đăng nhập thất bại");
        }
    }

    public UserDTO register(UserDTO userDTO) {
        String url = "http://user-service/users";
        String token = jwtUtil.generateToken(userDTO.getEmail(), userDTO.getRole());

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(token);

        HttpEntity<UserDTO> request = new HttpEntity<>(userDTO, headers);

        try {
            log.info("Gửi yêu cầu đăng ký người dùng mới: {}", userDTO.getEmail());
            ResponseEntity<UserDTO> response = restTemplate.exchange(
                    url,
                    HttpMethod.POST,
                    request,
                    UserDTO.class
            );

            log.info("Trạng thái phản hồi từ user-service: {}", response.getStatusCode());

            if (!response.getStatusCode().is2xxSuccessful() || response.getBody() == null) {
                log.warn("Đăng ký thất bại cho email: {}", userDTO.getEmail());
                throw new RuntimeException("Đăng ký thất bại");
            }

            log.info("Đăng ký thành công cho email: {}", userDTO.getEmail());
            return response.getBody();

        } catch (RestClientException e) {
            log.error("Lỗi khi gọi user-service: {}", e.getMessage(), e);
            throw new RuntimeException("Không thể kết nối tới user-service");
        } catch (Exception e) {
            log.error("Lỗi đăng ký: {}", e.getMessage(), e);
            throw new RuntimeException("Đăng ký thất bại");
        }
    }

    public UserInfoDTO getUserInfoByEmail(String email) {
        String url = "http://user-service/users/email/" + email;
        String internalToken = jwtUtil.generateToken(email, "ROLE_SYSTEM");

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(internalToken);
        HttpEntity<?> entity = new HttpEntity<>(headers);

        try {
            log.info("Gửi yêu cầu lấy thông tin người dùng: {}", email);
            ResponseEntity<UserInfoDTO> response = restTemplate.exchange(
                    url,
                    HttpMethod.GET,
                    entity,
                    UserInfoDTO.class
            );

            log.info("Trạng thái phản hồi từ user-service: {}", response.getStatusCode());

            if (!response.getStatusCode().is2xxSuccessful() || response.getBody() == null) {
                log.warn("Không tìm thấy người dùng với email: {}", email);
                throw new RuntimeException("Không tìm thấy người dùng");
            }

            return response.getBody();

        } catch (RestClientException e) {
            log.error("Lỗi khi gọi user-service: {}", e.getMessage(), e);
            throw new RuntimeException("Không thể kết nối tới user-service");
        } catch (Exception e) {
            log.error("Lỗi khi lấy thông tin người dùng: {}", e.getMessage(), e);
            throw new RuntimeException("Lỗi khi lấy thông tin người dùng");
        }
    }
}
