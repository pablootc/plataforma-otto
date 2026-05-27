package cl.utem.ottorobot.aspect;

import cl.utem.ottorobot.annotation.Audited;
import cl.utem.ottorobot.service.AuditService;
import jakarta.servlet.http.HttpServletRequest;
import java.util.UUID;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

@Aspect
@Component
public class AuditAspect {

    private final AuditService auditService;

    public AuditAspect(AuditService auditService) {
        this.auditService = auditService;
    }

    @Around("@annotation(audited)")
    public Object audit(ProceedingJoinPoint pjp, Audited audited) throws Throwable {
        String uid = resolveUid();
        String ip = resolveIp();
        String entidadId = resolveUuidArg(pjp.getArgs());
        try {
            Object result = pjp.proceed();
            auditService.log(uid, audited.accion(), audited.entidad(), entidadId, ip);
            return result;
        } catch (Exception e) {
            auditService.log(uid, audited.accion() + "_FALLIDO", audited.entidad(), entidadId, ip);
            throw e;
        }
    }

    private String resolveUid() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getPrincipal() == null) {
            return "anonymous";
        }
        return auth.getPrincipal().toString();
    }

    private String resolveIp() {
        try {
            ServletRequestAttributes attrs =
                (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
            if (attrs == null) {
                return "unknown";
            }
            HttpServletRequest req = attrs.getRequest();
            String forwarded = req.getHeader("X-Forwarded-For");
            if (forwarded != null && !forwarded.isBlank()) {
                return forwarded.split(",")[0].trim();
            }
            return req.getRemoteAddr();
        } catch (Exception e) {
            return "unknown";
        }
    }

    private String resolveUuidArg(Object[] args) {
        for (Object arg : args) {
            if (arg instanceof UUID) {
                return arg.toString();
            }
        }
        return null;
    }
}
