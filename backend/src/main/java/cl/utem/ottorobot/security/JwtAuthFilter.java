package cl.utem.ottorobot.security;

import cl.utem.ottorobot.model.entity.Usuario;
import cl.utem.ottorobot.model.enums.EstadoUsuario;
import cl.utem.ottorobot.repository.jpa.UsuarioRepository;
import cl.utem.ottorobot.service.FirebaseAuthService;
import com.google.firebase.auth.FirebaseToken;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.List;
import java.util.Optional;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    private final FirebaseAuthService firebaseAuthService;
    private final UsuarioRepository usuarioRepository;

    public JwtAuthFilter(FirebaseAuthService firebaseAuthService, UsuarioRepository usuarioRepository) {
        this.firebaseAuthService = firebaseAuthService;
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
            FilterChain chain) throws ServletException, IOException {
        String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            chain.doFilter(request, response);
            return;
        }
        String token = authHeader.substring(7);
        Optional<FirebaseToken> firebaseToken = firebaseAuthService.verifyIdToken(token);
        if (firebaseToken.isEmpty()) {
            chain.doFilter(request, response);
            return;
        }
        FirebaseToken decoded = firebaseToken.get();
        String uid = decoded.getUid();
        String email = decoded.getEmail();

        Optional<Usuario> userOpt = usuarioRepository.findByFirebaseUid(uid);
        if (userOpt.isEmpty() && email != null) {
            userOpt = usuarioRepository.findByEmail(email);
            userOpt.ifPresent(u -> {
                u.setFirebaseUid(uid);
                usuarioRepository.save(u);
            });
        }

        if (userOpt.isEmpty()) {
            chain.doFilter(request, response);
            return;
        }
        Usuario usuario = userOpt.get();
        if (usuario.getEliminado() || usuario.getEstado() == EstadoUsuario.INACTIVO) {
            chain.doFilter(request, response);
            return;
        }

        SimpleGrantedAuthority authority = new SimpleGrantedAuthority("ROLE_" + usuario.getRol().name());
        UsernamePasswordAuthenticationToken auth =
            new UsernamePasswordAuthenticationToken(uid, null, List.of(authority));
        auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
        SecurityContextHolder.getContext().setAuthentication(auth);
        chain.doFilter(request, response);
    }
}
