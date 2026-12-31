// Generado con `npm run tipos`. No editar a mano.
export interface paths {
    "/admin/auditoria": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Admin_auditoria"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/barberias": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Admin_barberias"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/barberias/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Admin_barberia"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/barberias/{id}/estado": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["Admin_moderar"];
        trace?: never;
    };
    "/admin/metricas": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Admin_metricas"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/notificaciones": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Admin_difundir"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/ordenes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Admin_ordenes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/planes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Admin_planes"];
        put?: never;
        post: operations["Admin_crearPlan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/planes/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["Admin_actualizarPlan"];
        trace?: never;
    };
    "/admin/resenas": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Admin_resenas"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/resenas/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["Admin_ocultarResena"];
        trace?: never;
    };
    "/admin/roles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Admin_roles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/suscripciones": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Admin_suscripciones"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/suscripciones/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["Admin_cancelarSuscripcion"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/usuarios": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Admin_usuarios"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/usuarios/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Admin_usuario"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/usuarios/{id}/bloqueo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["Admin_bloquear"];
        trace?: never;
    };
    "/admin/usuarios/{id}/plan": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Admin_asignarPlan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/admin/usuarios/{id}/rol": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["Admin_asignarRol"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/google": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Auth_google"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Auth_login"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/recuperar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Auth_recuperar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/reenviar-codigo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Auth_reenviar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/refrescar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Auth_refrescar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/registro": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Auth_registro"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/restablecer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Auth_restablecer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/salir": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Auth_salir"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/salir-de-todo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Auth_salirDeTodo"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/verificar-email": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Auth_verificar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Barberias_buscar"];
        put?: never;
        post: operations["Barberias_crear"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Barberias_ficha"];
        put?: never;
        post?: never;
        delete: operations["Barberias_baja"];
        options?: never;
        head?: never;
        patch: operations["Barberias_actualizar"];
        trace?: never;
    };
    "/barberias/{barberiaId}/ajustes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Barberias_ajustes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/barberos": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Equipo_crear"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/barberos/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["Equipo_quitar"];
        options?: never;
        head?: never;
        patch: operations["Equipo_actualizar"];
        trace?: never;
    };
    "/barberias/{barberiaId}/barberos/yo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Equipo_atenderYo"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/bloqueos": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Bloqueos_listar"];
        put?: never;
        post: operations["Bloqueos_crear"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/bloqueos/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["Bloqueos_borrar"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/chats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["ChatBarberia_listar"];
        put?: never;
        post: operations["ChatBarberia_abrir"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/cobro": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["Barberias_cobro"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/cobros": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Pagos_listar"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/disponibilidad": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Disponibilidad_dia"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/disponibilidad/dias": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Disponibilidad_dias"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/equipo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Equipo_ver"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/espera": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Avisar si se libera un lugar ese día. */
        post: operations["Espera_anotar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/favorita": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["Barberias_guardar"];
        post?: never;
        delete: operations["Barberias_quitar"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/horarios": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["Barberias_horarios"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/invitaciones": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Equipo_invitar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/invitaciones/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["Equipo_cancelar"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/irme": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Equipo_irme"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/miembros/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["Equipo_expulsar"];
        options?: never;
        head?: never;
        patch: operations["Equipo_rol"];
        trace?: never;
    };
    "/barberias/{barberiaId}/resenas": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Resenas_deBarberia"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/resenas/{id}/respuesta": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Resenas_responder"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/resumen": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Resumen_ver"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/servicios": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Incluye los desactivados. */
        get: operations["Servicios_listar"];
        put?: never;
        post: operations["Servicios_crear"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/servicios/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Los turnos ya reservados conservan nombre, precio y duración. */
        delete: operations["Servicios_borrar"];
        options?: never;
        head?: never;
        patch: operations["Servicios_actualizar"];
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["TurnosBarberia_agenda"];
        put?: never;
        post: operations["TurnosBarberia_cargar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["TurnosBarberia_ver"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos/{id}/ausente": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["TurnosBarberia_ausente"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos/{id}/barbero": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["TurnosBarberia_asignar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos/{id}/cancelar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** También rechaza un pedido pendiente. Si había seña, se devuelve. */
        post: operations["TurnosBarberia_cancelar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos/{id}/completar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["TurnosBarberia_completar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos/{id}/confirmar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["TurnosBarberia_confirmar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos/{id}/disponibilidad": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["TurnosBarberia_disponibilidadPara"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos/{id}/proponer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Propone otro horario o barbero. En turnos cargados a mano, lo mueve directamente. */
        post: operations["TurnosBarberia_proponer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos/{id}/propuesta/aceptar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["TurnosBarberia_aceptar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos/{id}/propuesta/rechazar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["TurnosBarberia_rechazar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos/disponibilidad": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Como la pública, pero sin anticipación mínima, tope de días ni cupo del plan. */
        get: operations["TurnosBarberia_disponibilidad"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/barberias/{barberiaId}/turnos/pendientes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["TurnosBarberia_pendientes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Chat_mios"];
        put?: never;
        post: operations["Chat_abrir"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chats/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["Chat_ocultar"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chats/{id}/bloqueo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Chat_bloquear"];
        delete: operations["Chat_desbloquear"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chats/{id}/leer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Chat_leer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chats/{id}/mensajes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Chat_mensajes"];
        put?: never;
        post: operations["Chat_enviar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/espera": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Espera_mias"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/espera/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["Espera_quitar"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/imagenes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Sube una foto y devuelve su URL. Se recodifica: así se valida de verdad y se borra la ubicación GPS que trae la foto. */
        post: operations["Imagenes_subir"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/invitaciones": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Las que esperan respuesta del usuario actual. */
        get: operations["Invitaciones_recibidas"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/invitaciones/{id}/aceptar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Invitaciones_aceptar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/invitaciones/{id}/rechazar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Invitaciones_rechazar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/invitaciones/enlace/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Vista previa desde el enlace del correo, antes de iniciar sesión. */
        get: operations["Invitaciones_porToken"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/invitaciones/enlace/{token}/aceptar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Invitaciones_aceptarEnlace"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notificaciones": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Notificaciones_listar"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notificaciones/{id}/leer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Notificaciones_leer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notificaciones/contador": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Para los globitos de la barra de navegación. */
        get: operations["Notificaciones_contador"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notificaciones/dispositivos": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Registra este teléfono o navegador para recibir push. */
        post: operations["Notificaciones_registrar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notificaciones/leer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Notificaciones_leerTodas"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/pagos/mp": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Pagos_estado"];
        put?: never;
        post?: never;
        delete: operations["Pagos_desconectar"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/pagos/mp/conectar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Devuelve la página de Mercado Pago donde la persona autoriza el cobro en su cuenta. */
        post: operations["Pagos_conectar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/planes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Planes_publicos"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/planes/{id}/contratar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Planes_contratar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/planes/mio": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Planes_mio"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/planes/ordenes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Planes_ordenes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/planes/ordenes/{id}/verificar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Planes_verificar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/resenas/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["Resenas_borrar"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/resenas/mias": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Resenas_mias"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/turnos": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Turnos_mios"];
        put?: never;
        post: operations["Turnos_reservar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/turnos/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Turnos_ver"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/turnos/{id}/cancelar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Turnos_cancelar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/turnos/{id}/disponibilidad": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Turnos_disponibilidad"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/turnos/{id}/pago": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Pagos_pagar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/turnos/{id}/pago/verificar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Llamar al volver de Mercado Pago: confirma sin esperar el aviso. */
        post: operations["Pagos_verificar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/turnos/{id}/propuesta/aceptar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Turnos_aceptar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/turnos/{id}/propuesta/rechazar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Turnos_rechazar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/turnos/{id}/reprogramar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Mueve el turno o deja una propuesta, según las reglas de la barbería: ver `estado` y `propuesta` en la respuesta. */
        post: operations["Turnos_reprogramar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/turnos/{id}/resena": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["Resenas_opinar"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ubicaciones/buscar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** De texto a coordenadas, para ubicar el pin al escribir una dirección. */
        get: operations["Ubicaciones_buscar"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ubicaciones/inverso": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** De coordenadas a dirección, para completar el formulario al mover el pin. */
        get: operations["Ubicaciones_inverso"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ubicaciones/paises": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Ubicaciones_paises"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ubicaciones/paises/{id}/provincias": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Ubicaciones_provincias"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ubicaciones/provincias/{id}/ciudades": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["Ubicaciones_ciudades"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/yo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Perfil, roles y permisos: lo primero que piden los frontends al abrir. */
        get: operations["Usuarios_perfil"];
        put?: never;
        post?: never;
        delete: operations["Usuarios_eliminar"];
        options?: never;
        head?: never;
        patch: operations["Usuarios_actualizar"];
        trace?: never;
    };
    "/yo/password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Cambiarla cierra todas las sesiones: hay que volver a entrar. Crear la primera, no. */
        post: operations["Usuarios_cambiarPassword"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        AbrirChatDto: {
            /** Format: uuid */
            barberiaId: string;
        };
        AbrirChatEquipoDto: {
            /** Format: uuid */
            clienteId: string;
        };
        ActualizarBarberiaDto: {
            anticipacionMaximaDias?: number;
            anticipacionMinimaMin?: number;
            confirmacionAutomatica?: boolean;
            descripcion?: string;
            direccion?: string;
            imagenes?: string[];
            /** Format: uri */
            imagenPerfil?: string | null;
            intervaloMinutos?: number;
            latitud?: number;
            longitud?: number;
            nombre?: string;
            telefono?: string | null;
            ventanaCambiosHoras?: number;
            /** @description false la oculta de la búsqueda y deja de recibir reservas. */
            visible?: boolean;
        };
        ActualizarBarberoDto: {
            apellido?: string;
            bio?: string | null;
            /** Format: uri */
            foto?: string | null;
            /** @description Vacío = atiende en el horario de la barbería. Admite varios tramos por día. */
            horarios?: components["schemas"]["TramoDto"][];
            nombre?: string;
            /** @description Vacío = hace todos los servicios. */
            servicioIds?: string[];
        };
        ActualizarPerfilDto: {
            apellido?: string;
            ciudadId?: number;
            fechaNacimiento?: string | null;
            /** Format: uri */
            foto?: string | null;
            nombre?: string;
            telefono?: string | null;
        };
        ActualizarPlanDto: {
            active?: boolean;
            autoActivacion?: boolean;
            bienvenida?: boolean;
            cantDias?: number;
            descripcion?: string;
            maxBarberos?: number | null;
            nombre?: string;
            /** @enum {string} */
            planTipo?: "COMPRABLE" | "ASIGNABLE" | "CANGELABLE" | "GRATIS";
            precio?: number;
            soportePrioritario?: boolean;
            turnosMaximos?: number;
        };
        ActualizarServicioDto: {
            activo?: boolean;
            descripcion?: string | null;
            duracionMin?: number;
            nombre?: string;
            orden?: number;
            precio?: number;
        };
        AsignarDto: {
            /** Format: uuid */
            barberoId: string;
        };
        AsignarPlanDto: {
            dias?: number;
            /** Format: uuid */
            planId: string;
        };
        AuditoriaVista: {
            accion: string;
            actor: string;
            detalle: {
                [key: string]: unknown;
            } | null;
            entidad: string;
            entidadId: string | null;
            /** Format: date-time */
            fecha: string;
            id: string;
        };
        BarberiaAdminVista: {
            cantidadDeResenas: number;
            ciudad: string | null;
            /** Format: date-time */
            creada: string;
            descripcion: string;
            direccion: string;
            /** @enum {string} */
            estado: "PENDIENTE" | "ACTIVO" | "INACTIVO" | "RECHAZADO" | "BANEO" | "BORRADO";
            id: string;
            imagenes: string[];
            imagenPerfil: string | null;
            latitud: number;
            longitud: number;
            motivoEstado: string | null;
            nombre: string;
            propietario: components["schemas"]["PersonaVista"];
            puntaje: number;
            telefono: string | null;
        };
        BarberiaAjustes: {
            abiertaAhora: boolean;
            barberos: components["schemas"]["BarberoPublico"][];
            cantidadDeResenas: number;
            ciudad: components["schemas"]["CiudadVista"] | null;
            descripcion: string;
            direccion: string;
            /** @enum {string} */
            estado: "PENDIENTE" | "ACTIVO" | "INACTIVO" | "RECHAZADO" | "BANEO" | "BORRADO";
            favorita: boolean;
            horarios: components["schemas"]["HorarioVista"][];
            id: string;
            imagenes: string[];
            imagenPerfil: string | null;
            latitud: number;
            longitud: number;
            /** @enum {string} */
            modoCobro: "BARBERIA" | "BARBERO";
            /** @description Por qué fue rechazada o suspendida. */
            motivoEstado: string | null;
            nombre: string;
            /** @description Qué falta para poder recibir reservas. */
            pendientes: ("HORARIOS" | "SERVICIOS" | "BARBEROS")[];
            puntaje: number;
            reglas: components["schemas"]["ReglasReserva"];
            servicios: components["schemas"]["ServicioVista"][];
            telefono: string | null;
            zonaHoraria: string;
        };
        BarberiaFicha: {
            abiertaAhora: boolean;
            barberos: components["schemas"]["BarberoPublico"][];
            cantidadDeResenas: number;
            ciudad: components["schemas"]["CiudadVista"] | null;
            descripcion: string;
            direccion: string;
            /** @enum {string} */
            estado: "PENDIENTE" | "ACTIVO" | "INACTIVO" | "RECHAZADO" | "BANEO" | "BORRADO";
            favorita: boolean;
            horarios: components["schemas"]["HorarioVista"][];
            id: string;
            imagenes: string[];
            imagenPerfil: string | null;
            latitud: number;
            longitud: number;
            nombre: string;
            puntaje: number;
            reglas: components["schemas"]["ReglasReserva"];
            servicios: components["schemas"]["ServicioVista"][];
            telefono: string | null;
            zonaHoraria: string;
        };
        BarberiaResumida: {
            /** @enum {string} */
            estado: "PENDIENTE" | "ACTIVO" | "INACTIVO" | "RECHAZADO" | "BANEO" | "BORRADO";
            id: string;
            imagenPerfil: string | null;
            nombre: string;
        };
        BarberiaTarjeta: {
            abiertaAhora: boolean;
            cantidadDeResenas: number;
            ciudad: string | null;
            direccion: string;
            /** @description `null` si la búsqueda no incluyó coordenadas. */
            distanciaKm: number | null;
            favorita: boolean;
            id: string;
            imagen: string | null;
            latitud: number;
            longitud: number;
            nombre: string;
            /** @description Precio del servicio más barato. */
            precioDesde: number | null;
            puntaje: number;
        };
        BarberoPublico: {
            apellido: string;
            bio: string | null;
            foto: string | null;
            id: string;
            nombre: string;
            /** @description Vacío = hace todos. */
            servicioIds: string[];
        };
        BarberoVista: {
            apellido: string;
            bio: string | null;
            /** @description Conectó su Mercado Pago. */
            cobraConMp: boolean;
            foto: string | null;
            horarios: components["schemas"]["TramoVista"][];
            id: string;
            /** @description Email con invitación pendiente. */
            invitado: string | null;
            nombre: string;
            servicioIds: string[];
            /** @description Tiene cuenta propia y maneja su agenda. */
            vinculado: boolean;
        };
        BloqueoDto: {
            /**
             * Format: uuid
             * @description Sin barbero, cierra toda la barbería.
             */
            barberoId?: string;
            fin: string;
            inicio: string;
            motivo?: string;
        };
        BloqueoUsuarioDto: {
            bloqueado: boolean;
            motivo?: string;
        };
        BloqueoVista: {
            barberoId: string | null;
            /** Format: date-time */
            fin: string;
            id: string;
            /** Format: date-time */
            inicio: string;
            motivo: string | null;
        };
        CambiarPasswordDto: {
            /** @description Obligatoria salvo en cuentas creadas con Google que todavía no tienen contraseña. */
            actual?: string;
            nueva: string;
        };
        CambiarRolDto: {
            /** @enum {string} */
            rol: "ENCARGADO" | "RECEPCION" | "BARBERO";
        };
        CancelarDto: {
            motivo?: string;
        };
        ChatVista: {
            barberiaId: string;
            /** @description Alguna de las partes lo bloqueó: no se puede escribir. */
            bloqueado: boolean;
            /** @description Bloqueado por mi lado: se puede desbloquear. */
            bloqueadoPorMi: boolean;
            clienteId: string;
            foto: string | null;
            id: string;
            /** @description La otra parte. */
            nombre: string;
            sinLeer: number;
            /** Format: date-time */
            ultimaActividad: string;
            ultimoMensaje: string | null;
        };
        CiudadVista: {
            id: number;
            latitud: number | null;
            longitud: number | null;
            nombre: string;
            pais: components["schemas"]["LugarVista"];
            provincia: components["schemas"]["LugarVista"];
        };
        CobroVista: {
            barbero: string | null;
            cliente: string;
            comision: number;
            /** @enum {string} */
            estado: "PENDIENTE" | "APROBADO" | "RECHAZADO" | "REEMBOLSO_PENDIENTE" | "REEMBOLSADO" | "CONTRACARGO";
            /** Format: date-time */
            fecha: string;
            id: string;
            monto: number;
            turnoId: string;
        };
        CodigoDto: {
            codigo: string;
        };
        ConfigurarCobroDto: {
            /** @enum {string} */
            modoCobro: "BARBERIA" | "BARBERO";
            /** @enum {string} */
            senaAlcance: "TODOS" | "NUEVOS_O_AUSENTES";
            /** @enum {string} */
            senaTipo: "NINGUNA" | "FIJA" | "PORCENTAJE" | "TOTAL";
            /** @description Pesos si es FIJA, 1-100 si es PORCENTAJE. */
            senaValor: number;
        };
        ContadorVista: {
            mensajes: number;
            notificaciones: number;
        };
        CotizacionDia: {
            /** @description La barbería llegó al tope de reservas online de su plan. */
            cupoAgotado: boolean;
            duracionMin: number;
            fecha: string;
            horarios: components["schemas"]["HorarioLibre"][];
            precio: number;
            /** @description Lo que hay que pagar online para confirmar; 0 si no se pide seña. */
            sena: number;
            zonaHoraria: string;
        };
        CrearBarberiaDto: {
            /** @description El dueño también corta: se crea su perfil de barbero. */
            atiendo: boolean;
            descripcion: string;
            direccion: string;
            horarios: components["schemas"]["HorarioDto"][];
            imagenes?: string[];
            /** Format: uri */
            imagenPerfil?: string | null;
            latitud: number;
            longitud: number;
            nombre: string;
            servicios?: components["schemas"]["CrearServicioDto"][];
            telefono?: string | null;
            /** @description Zona del dispositivo (`Intl.DateTimeFormat().resolvedOptions().timeZone`). */
            zonaHoraria?: string;
        };
        CrearBarberoDto: {
            apellido?: string;
            bio?: string | null;
            /**
             * Format: email
             * @description Si se indica, le llega una invitación para manejar su propia agenda.
             */
            email?: string;
            /** Format: uri */
            foto?: string | null;
            /** @description Vacío = atiende en el horario de la barbería. Admite varios tramos por día. */
            horarios?: components["schemas"]["TramoDto"][];
            nombre: string;
            /** @description Vacío = hace todos los servicios. */
            servicioIds?: string[];
        };
        CrearPlanDto: {
            active?: boolean;
            autoActivacion?: boolean;
            bienvenida?: boolean;
            cantDias: number;
            descripcion: string;
            maxBarberos: number | null;
            nombre: string;
            /** @enum {string} */
            planTipo: "COMPRABLE" | "ASIGNABLE" | "CANGELABLE" | "GRATIS";
            precio: number;
            soportePrioritario?: boolean;
            turnosMaximos: number;
        };
        CrearServicioDto: {
            descripcion?: string | null;
            duracionMin: number;
            nombre: string;
            orden?: number;
            precio: number;
        };
        CuentaMpVista: {
            alias: string | null;
            conectada: boolean;
            /** @description La plataforma tiene Mercado Pago configurado. */
            disponible: boolean;
            requiereReconectar: boolean;
        };
        DestinoDto: {
            /**
             * @description A dónde volver al terminar en Mercado Pago.
             * @enum {string}
             */
            destino: "WEB" | "NATIVO";
        };
        DiaDisponible: {
            /** @description La barbería llegó al tope de reservas online de su plan. */
            cupoAgotado: boolean;
            fecha: string;
            horarios: components["schemas"]["HorarioLibre"][];
        };
        DiaResumen: {
            fecha: string;
            ingresos: number;
            turnos: number;
        };
        DifusionDto: {
            /** @enum {string} */
            destinatarios: "TODOS" | "CLIENTES" | "BARBERIAS";
            mensaje: string;
            titulo: string;
        };
        DifusionVista: {
            enviados: number;
        };
        DireccionInversaVista: {
            direccion: string | null;
        };
        DireccionVista: {
            direccion: string;
            latitud: number;
            longitud: number;
        };
        DispositivoDto: {
            /** @enum {string} */
            proveedor: "EXPO" | "FCM";
            token: string;
        };
        EliminarCuentaDto: {
            /** @description Obligatoria si la cuenta tiene contraseña. */
            password?: string;
        };
        EnlaceVista: {
            url: string;
        };
        EquipoVista: {
            barberos: components["schemas"]["BarberoVista"][];
            invitaciones: components["schemas"]["InvitacionVista"][];
            /** @description Tope de barberos del plan; `null` = sin límite. */
            maxBarberos: number | null;
            miembros: components["schemas"]["MiembroVista"][];
        };
        EsperaDto: {
            /** Format: uuid */
            barberoId?: string;
            fecha: string;
        };
        EsperaVista: {
            barberia: string;
            barberiaId: string;
            barberoId: string | null;
            fecha: string;
            id: string;
        };
        EventoVista: {
            /** @description Quién lo hizo, si fue una persona. */
            autor: string | null;
            detalle: {
                [key: string]: unknown;
            } | null;
            /** Format: date-time */
            fecha: string;
            /** @enum {string} */
            parte: "CLIENTE" | "BARBERIA" | "SISTEMA";
            tipo: string;
        };
        GoogleDto: {
            /** @description ID token que entrega Google Identity Services (web) o Google Sign-In (Android / iOS). */
            idToken: string;
        };
        HorarioDto: {
            /** @enum {string} */
            dia: "LUNES" | "MARTES" | "MIERCOLES" | "JUEVES" | "VIERNES" | "SABADO" | "DOMINGO";
            horaApertura: string;
            horaCierre: string;
            pausaFin?: string | null;
            pausaInicio?: string | null;
        };
        HorarioLibre: {
            barberoIds: string[];
            /** @description Hora local de la barbería, "15:30". */
            hora: string;
            /** Format: date-time */
            inicio: string;
        };
        HorariosDto: {
            /** @description Semana completa: un día que no está en la lista queda cerrado. */
            horarios: components["schemas"]["HorarioDto"][];
        };
        HorarioVista: {
            /** @enum {string} */
            dia: "LUNES" | "MARTES" | "MIERCOLES" | "JUEVES" | "VIERNES" | "SABADO" | "DOMINGO";
            horaApertura: string;
            horaCierre: string;
            pausaFin: string | null;
            pausaInicio: string | null;
        };
        InvitacionRecibida: {
            barberia: components["schemas"]["BarberiaResumida"];
            /** @enum {string} */
            estado: "PENDIENTE" | "ACEPTADA" | "RECHAZADA" | "CANCELADA";
            /** Format: date-time */
            expiraEn: string;
            id: string;
            /** @enum {string} */
            rol: "PROPIETARIO" | "ENCARGADO" | "RECEPCION" | "BARBERO";
        };
        InvitacionVista: {
            barberoId: string | null;
            email: string;
            /** @enum {string} */
            estado: "PENDIENTE" | "ACEPTADA" | "RECHAZADA" | "CANCELADA";
            /** Format: date-time */
            expiraEn: string;
            id: string;
            /** @enum {string} */
            rol: "PROPIETARIO" | "ENCARGADO" | "RECEPCION" | "BARBERO";
        };
        InvitarDto: {
            /**
             * Format: uuid
             * @description Perfil ya cargado que se vincula a esta persona cuando acepte.
             */
            barberoId?: string;
            /** Format: email */
            email: string;
            /** @enum {string} */
            rol: "ENCARGADO" | "RECEPCION" | "BARBERO";
        };
        LoginDto: {
            /** Format: email */
            email: string;
            password: string;
        };
        LugarVista: {
            id: number;
            nombre: string;
        };
        MembresiaAdmin: {
            barberia: string;
            barberiaId: string;
            rol: string;
        };
        MembresiaVista: {
            barberia: components["schemas"]["BarberiaResumida"];
            /** @description Su perfil de barbero, si atiende turnos. */
            barberoId: string | null;
            /** @description Lo que puede hacer en esa barbería; los frontends muestran u ocultan según esto. */
            permisos: string[];
            /** @enum {string} */
            rol: "PROPIETARIO" | "ENCARGADO" | "RECEPCION" | "BARBERO";
        };
        MensajeDto: {
            contenido: string;
        };
        MensajesVista: {
            hayMas: boolean;
            items: components["schemas"]["MensajeVista"][];
        };
        MensajeVista: {
            /** @description Nombre de quien escribió, para distinguir a los del equipo. */
            autor: string;
            contenido: string;
            /** Format: date-time */
            fecha: string;
            id: string;
            leido: boolean;
            /** @description Lo escribió mi lado de la conversación. */
            mio: boolean;
        };
        MetricasVista: {
            barberiasActivas: number;
            barberiasPendientes: number;
            /** @description Cuentas de Mercado Pago vinculadas por barberos y dueños. */
            cuentasMp: number;
            /** @description Ventas de planes acreditadas en los últimos 30 días. */
            ingresosPlanes30d: number;
            serie: components["schemas"]["SerieDia"][];
            suscripcionesPagas: number;
            turnos30d: number;
            turnosAusentes30d: number;
            turnosCancelados30d: number;
            turnosCompletados30d: number;
            usuarios: number;
            usuariosNuevos30d: number;
        };
        MiembroVista: {
            apellido: string;
            email: string;
            foto: string | null;
            id: string;
            nombre: string;
            /** @enum {string} */
            rol: "PROPIETARIO" | "ENCARGADO" | "RECEPCION" | "BARBERO";
            usuarioId: string;
        };
        MisResenas: {
            items: components["schemas"]["ResenaVista"][];
        };
        ModerarBarberiaDto: {
            /**
             * @description ACTIVO publica, RECHAZADO pide correcciones, BANEO suspende.
             * @enum {string}
             */
            estado: "ACTIVO" | "RECHAZADO" | "BANEO";
            /** @description Lo lee el dueño. Obligatorio salvo al aprobar. */
            motivo?: string;
        };
        NotificacionVista: {
            /** @description Con valor si llegó por ser parte del equipo de esa barbería. */
            barberiaId: string | null;
            /** Format: date-time */
            fecha: string;
            id: string;
            leido: boolean;
            mensaje: string;
            /** @description TURNO, PROPUESTA, RECORDATORIO, RESENA, ESPERA, EQUIPO, BARBERIA, PLAN o AVISO. */
            tipo: string;
            titulo: string;
            turnoId: string | null;
        };
        OcultarResenaDto: {
            oculta: boolean;
        };
        OrdenAdminVista: {
            /** @enum {string} */
            estado: "PENDIENTE" | "ENPROCESO" | "CANCELADO" | "COMPLETADO" | "REEMBOLSADO" | "CONTRACARGO";
            /** Format: date-time */
            fecha: string;
            id: string;
            montoRecibido: number | null;
            pagoId: string | null;
            plan: string;
            precio: number;
            usuario: components["schemas"]["PersonaVista"] | null;
        };
        OrdenVista: {
            /** @enum {string} */
            estado: "PENDIENTE" | "ENPROCESO" | "CANCELADO" | "COMPLETADO" | "REEMBOLSADO" | "CONTRACARGO";
            /** Format: date-time */
            fecha: string;
            id: string;
            plan: string;
            precio: number;
        };
        PaginaAuditoria: {
            items: components["schemas"]["AuditoriaVista"][];
            pagina: number;
            paginas: number;
            total: number;
        };
        PaginaBarberias: {
            items: components["schemas"]["BarberiaTarjeta"][];
            pagina: number;
            paginas: number;
            total: number;
        };
        PaginaBarberiasAdmin: {
            items: components["schemas"]["BarberiaAdminVista"][];
            pagina: number;
            paginas: number;
            total: number;
        };
        PaginaCobros: {
            items: components["schemas"]["CobroVista"][];
            pagina: number;
            paginas: number;
            total: number;
        };
        PaginaNotificaciones: {
            items: components["schemas"]["NotificacionVista"][];
            pagina: number;
            paginas: number;
            total: number;
        };
        PaginaOrdenes: {
            items: components["schemas"]["OrdenAdminVista"][];
            pagina: number;
            paginas: number;
            total: number;
        };
        PaginaResenas: {
            /** @description Cantidad de reseñas de 1, 2, 3, 4 y 5 estrellas. */
            distribucion: number[];
            items: components["schemas"]["ResenaVista"][];
            pagina: number;
            paginas: number;
            promedio: number;
            total: number;
        };
        PaginaResenasAdmin: {
            items: components["schemas"]["ResenaAdminVista"][];
            pagina: number;
            paginas: number;
            total: number;
        };
        PaginaSuscripciones: {
            items: components["schemas"]["SuscripcionAdminVista"][];
            pagina: number;
            paginas: number;
            total: number;
        };
        PaginaTurnos: {
            items: components["schemas"]["TurnoVista"][];
            pagina: number;
            paginas: number;
            total: number;
        };
        PaginaUsuariosAdmin: {
            items: components["schemas"]["UsuarioAdminVista"][];
            pagina: number;
            paginas: number;
            total: number;
        };
        PerfilVista: {
            apellido: string;
            ciudad: components["schemas"]["CiudadVista"] | null;
            email: string;
            emailVerificado: boolean;
            fechaNacimiento: string | null;
            foto: string | null;
            id: string;
            membresias: components["schemas"]["MembresiaVista"][];
            nombre: string;
            permisosPlataforma: string[];
            /** @enum {string|null} */
            rolPlataforma: "SUPERADMIN" | "MODERADOR" | "SOPORTE" | "FINANZAS" | null;
            telefono: string | null;
            tienePassword: boolean;
        };
        PersonaVista: {
            email: string;
            id: string;
            nombre: string;
        };
        PlanVista: {
            active: boolean;
            autoActivacion: boolean;
            bienvenida: boolean;
            cantDias: number;
            descripcion: string;
            id: string;
            /** @description `null` = sin límite. */
            maxBarberos: number | null;
            nombre: string;
            /** @enum {string} */
            planTipo: "COMPRABLE" | "ASIGNABLE" | "CANGELABLE" | "GRATIS";
            precio: number;
            soportePrioritario: boolean;
            turnosMaximos: number;
        };
        ProponerDto: {
            /** Format: uuid */
            barberoId?: string;
            inicio: string;
            mensaje?: string;
        };
        PropuestaVista: {
            /** @enum {string} */
            autor: "CLIENTE" | "BARBERIA" | "SISTEMA";
            barbero: components["schemas"]["TurnoBarbero"] | null;
            /** @enum {string} */
            estado: "PENDIENTE" | "ACEPTADA" | "RECHAZADA" | "REEMPLAZADA" | "VENCIDA";
            /** Format: date-time */
            fin: string;
            id: string;
            /** Format: date-time */
            inicio: string;
            mensaje: string | null;
            /** Format: date-time */
            venceEn: string;
        };
        RankingItem: {
            ingresos: number;
            nombre: string;
            turnos: number;
        };
        RecuperarDto: {
            /** Format: email */
            email: string;
        };
        RefrescarDto: {
            /** @description Sólo la app nativa: en la web viaja en una cookie httpOnly. */
            refreshToken?: string;
        };
        RegistroDto: {
            apellido: string;
            ciudadId?: number;
            /** Format: email */
            email: string;
            nombre: string;
            password: string;
            telefono?: string;
        };
        ReglasReserva: {
            anticipacionMaximaDias: number;
            anticipacionMinimaMin: number;
            confirmacionAutomatica: boolean;
            intervaloMinutos: number;
            /** @enum {string} */
            senaAlcance: "TODOS" | "NUEVOS_O_AUSENTES";
            /** @enum {string} */
            senaTipo: "NINGUNA" | "FIJA" | "PORCENTAJE" | "TOTAL";
            senaValor: number;
            ventanaCambiosHoras: number;
        };
        ResenaAdminVista: {
            autor: components["schemas"]["PersonaVista"];
            barberia: string;
            barberiaId: string;
            calificacion: number;
            descripcion: string | null;
            /** Format: date-time */
            fecha: string;
            id: string;
            oculta: boolean;
            respuesta: string | null;
        };
        ResenaDto: {
            calificacion: number;
            descripcion?: string;
        };
        ResenaVista: {
            autor: string;
            barberia: string;
            barberiaId: string;
            barbero: string | null;
            calificacion: number;
            descripcion: string | null;
            /** Format: date-time */
            fecha: string;
            foto: string | null;
            id: string;
            mia: boolean;
            respuesta: string | null;
        };
        ReservarDto: {
            /** Format: uuid */
            barberiaId: string;
            /**
             * Format: uuid
             * @description Sin barbero, se asigna al que tenga menos turnos ese día.
             */
            barberoId?: string;
            /** @description Uno de los `inicio` que devolvió la disponibilidad. */
            inicio: string;
            notas?: string;
            servicioIds: string[];
        };
        RespuestaDto: {
            respuesta: string;
        };
        RestablecerDto: {
            codigo: string;
            /** Format: email */
            email: string;
            password: string;
        };
        ResumenBarberia: {
            ausentes: number;
            barberos: components["schemas"]["RankingItem"][];
            cancelados: number;
            clientes: number;
            clientesNuevos: number;
            completados: number;
            ingresos: number;
            pendientes: number;
            porDia: components["schemas"]["DiaResumen"][];
            /** @description Turnos por venir, sin importar el rango. */
            proximos: number;
            servicios: components["schemas"]["RankingItem"][];
        };
        ResumenDia: {
            fecha: string;
            /** @description Cantidad de horarios libres. */
            libres: number;
        };
        RolPlataformaDto: {
            /** @enum {string|null} */
            rol: "SUPERADMIN" | "MODERADOR" | "SOPORTE" | "FINANZAS" | null;
        };
        RolVista: {
            permisos: string[];
            /** @enum {string} */
            rol: "SUPERADMIN" | "MODERADOR" | "SOPORTE" | "FINANZAS";
        };
        SalirDto: {
            /** @description Sólo la app nativa: en la web viaja en una cookie httpOnly. */
            refreshToken?: string;
            /** @description Token push del dispositivo, para que deje de recibir avisos de esta cuenta. */
            tokenPush?: string;
        };
        SerieDia: {
            fecha: string;
            turnos: number;
            usuarios: number;
        };
        ServicioVista: {
            activo: boolean;
            descripcion: string | null;
            duracionMin: number;
            id: string;
            nombre: string;
            orden: number;
            precio: number;
        };
        SesionVista: {
            accessToken: string;
            /** @description Sólo para la app nativa. */
            refreshToken?: string;
        };
        SuscripcionAdminVista: {
            /** @description `false` si se asignó a mano o como bienvenida. */
            comprada: boolean;
            /** Format: date-time */
            desde: string;
            /** @enum {string} */
            estado: "ACTIVO" | "EXPIRADO" | "CANCELADO" | "PENDIENTE" | "SUSPENDIDO" | "REEMBOLSADO" | "CONTRACARGO";
            /** Format: date-time */
            hasta: string;
            id: string;
            plan: string;
            usuario: components["schemas"]["PersonaVista"];
        };
        SuscripcionVista: {
            plan: components["schemas"]["PlanVista"];
            /**
             * Format: date-time
             * @description `null` en el plan gratuito.
             */
            venceEn: string | null;
        };
        TramoDto: {
            desde: string;
            /** @enum {string} */
            dia: "LUNES" | "MARTES" | "MIERCOLES" | "JUEVES" | "VIERNES" | "SABADO" | "DOMINGO";
            hasta: string;
        };
        TramoVista: {
            desde: string;
            /** @enum {string} */
            dia: "LUNES" | "MARTES" | "MIERCOLES" | "JUEVES" | "VIERNES" | "SABADO" | "DOMINGO";
            hasta: string;
        };
        TurnoBarberia: {
            direccion: string;
            id: string;
            imagenPerfil: string | null;
            latitud: number;
            longitud: number;
            nombre: string;
            telefono: string | null;
            zonaHoraria: string;
        };
        TurnoBarbero: {
            apellido: string;
            foto: string | null;
            id: string;
            nombre: string;
        };
        TurnoCliente: {
            foto: string | null;
            /** @description `null` si se cargó a mano para alguien sin cuenta. */
            id: string | null;
            nombre: string;
            telefono: string | null;
        };
        TurnoDetalle: {
            acciones: ("PAGAR" | "CONFIRMAR" | "CANCELAR" | "REPROGRAMAR" | "PROPONER" | "ACEPTAR_PROPUESTA" | "RECHAZAR_PROPUESTA" | "ASIGNAR" | "COMPLETAR" | "AUSENTE" | "RESENAR" | "REPETIR")[];
            barberia: components["schemas"]["TurnoBarberia"];
            barbero: components["schemas"]["TurnoBarbero"] | null;
            /** @description El cliente pidió a este barbero. */
            barberoElegido: boolean;
            /**
             * Format: date-time
             * @description Hasta cuándo el cliente puede cancelar o mover sin perder la seña.
             */
            cambiosHasta: string;
            /** @enum {string|null} */
            canceladoPor: "CLIENTE" | "BARBERIA" | "SISTEMA" | null;
            cliente: components["schemas"]["TurnoCliente"];
            duracionMin: number;
            /** @enum {string} */
            estado: "PENDIENTE_PAGO" | "PENDIENTE" | "CONFIRMADO" | "COMPLETADO" | "CANCELADO" | "AUSENTE" | "VENCIDO";
            /** Format: date-time */
            fin: string;
            historial: components["schemas"]["EventoVista"][];
            id: string;
            /** Format: date-time */
            inicio: string;
            motivoCancelacion: string | null;
            notas: string | null;
            /** @enum {string} */
            origen: "CLIENTE" | "MANUAL";
            pago: components["schemas"]["TurnoPago"] | null;
            precio: number;
            propuesta: components["schemas"]["PropuestaVista"] | null;
            sena: number;
            servicios: components["schemas"]["TurnoServicio"][];
            /** Format: date-time */
            venceEn: string | null;
        };
        TurnoManualDto: {
            /** Format: uuid */
            barberoId: string;
            clienteNombre: string;
            clienteTelefono?: string;
            inicio: string;
            notas?: string;
            servicioIds: string[];
        };
        TurnoPago: {
            /** @enum {string} */
            estado: "PENDIENTE" | "APROBADO" | "RECHAZADO" | "REEMBOLSO_PENDIENTE" | "REEMBOLSADO" | "CONTRACARGO";
            monto: number;
        };
        TurnoServicio: {
            duracionMin: number;
            nombre: string;
            precio: number;
            servicioId: string | null;
        };
        TurnoVista: {
            acciones: ("PAGAR" | "CONFIRMAR" | "CANCELAR" | "REPROGRAMAR" | "PROPONER" | "ACEPTAR_PROPUESTA" | "RECHAZAR_PROPUESTA" | "ASIGNAR" | "COMPLETAR" | "AUSENTE" | "RESENAR" | "REPETIR")[];
            barberia: components["schemas"]["TurnoBarberia"];
            barbero: components["schemas"]["TurnoBarbero"] | null;
            /** @description El cliente pidió a este barbero. */
            barberoElegido: boolean;
            /**
             * Format: date-time
             * @description Hasta cuándo el cliente puede cancelar o mover sin perder la seña.
             */
            cambiosHasta: string;
            /** @enum {string|null} */
            canceladoPor: "CLIENTE" | "BARBERIA" | "SISTEMA" | null;
            cliente: components["schemas"]["TurnoCliente"];
            duracionMin: number;
            /** @enum {string} */
            estado: "PENDIENTE_PAGO" | "PENDIENTE" | "CONFIRMADO" | "COMPLETADO" | "CANCELADO" | "AUSENTE" | "VENCIDO";
            /** Format: date-time */
            fin: string;
            id: string;
            /** Format: date-time */
            inicio: string;
            motivoCancelacion: string | null;
            notas: string | null;
            /** @enum {string} */
            origen: "CLIENTE" | "MANUAL";
            pago: components["schemas"]["TurnoPago"] | null;
            precio: number;
            propuesta: components["schemas"]["PropuestaVista"] | null;
            sena: number;
            servicios: components["schemas"]["TurnoServicio"][];
            /** Format: date-time */
            venceEn: string | null;
        };
        UsuarioAdminDetalle: {
            apellido: string;
            ausencias: number;
            bloqueado: boolean;
            /** Format: date-time */
            creado: string;
            email: string;
            emailVerificado: boolean;
            foto: string | null;
            id: string;
            membresias: components["schemas"]["MembresiaAdmin"][];
            nombre: string;
            plan: string;
            /** Format: date-time */
            planVence: string | null;
            /** @enum {string|null} */
            rolPlataforma: "SUPERADMIN" | "MODERADOR" | "SOPORTE" | "FINANZAS" | null;
            telefono: string | null;
            turnos: number;
        };
        UsuarioAdminVista: {
            apellido: string;
            bloqueado: boolean;
            /** Format: date-time */
            creado: string;
            email: string;
            emailVerificado: boolean;
            foto: string | null;
            id: string;
            nombre: string;
            /** @enum {string|null} */
            rolPlataforma: "SUPERADMIN" | "MODERADOR" | "SOPORTE" | "FINANZAS" | null;
            telefono: string | null;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    Admin_auditoria: {
        parameters: {
            query: {
                buscar?: string;
                pagina: number;
                porPagina: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaAuditoria"];
                };
            };
        };
    };
    Admin_barberias: {
        parameters: {
            query: {
                buscar?: string;
                estado?: "PENDIENTE" | "ACTIVO" | "INACTIVO" | "RECHAZADO" | "BANEO" | "BORRADO";
                pagina: number;
                porPagina: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaBarberiasAdmin"];
                };
            };
        };
    };
    Admin_barberia: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BarberiaAdminVista"];
                };
            };
        };
    };
    Admin_moderar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ModerarBarberiaDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BarberiaAdminVista"];
                };
            };
        };
    };
    Admin_metricas: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MetricasVista"];
                };
            };
        };
    };
    Admin_difundir: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DifusionDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DifusionVista"];
                };
            };
        };
    };
    Admin_ordenes: {
        parameters: {
            query: {
                buscar?: string;
                estado?: "PENDIENTE" | "ENPROCESO" | "CANCELADO" | "COMPLETADO" | "REEMBOLSADO" | "CONTRACARGO";
                pagina: number;
                porPagina: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaOrdenes"];
                };
            };
        };
    };
    Admin_planes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PlanVista"][];
                };
            };
        };
    };
    Admin_crearPlan: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CrearPlanDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PlanVista"];
                };
            };
        };
    };
    Admin_actualizarPlan: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ActualizarPlanDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PlanVista"];
                };
            };
        };
    };
    Admin_resenas: {
        parameters: {
            query: {
                buscar?: string;
                ocultas?: boolean;
                pagina: number;
                porPagina: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaResenasAdmin"];
                };
            };
        };
    };
    Admin_ocultarResena: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OcultarResenaDto"];
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Admin_roles: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RolVista"][];
                };
            };
        };
    };
    Admin_suscripciones: {
        parameters: {
            query: {
                buscar?: string;
                pagina: number;
                porPagina: number;
                /** @description Sólo las que siguen vigentes. */
                vigentes?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaSuscripciones"];
                };
            };
        };
    };
    Admin_cancelarSuscripcion: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Admin_usuarios: {
        parameters: {
            query: {
                bloqueados?: boolean;
                buscar?: string;
                pagina: number;
                porPagina: number;
                /** @description Sólo el equipo de la plataforma. */
                staff?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaUsuariosAdmin"];
                };
            };
        };
    };
    Admin_usuario: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UsuarioAdminDetalle"];
                };
            };
        };
    };
    Admin_bloquear: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BloqueoUsuarioDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UsuarioAdminDetalle"];
                };
            };
        };
    };
    Admin_asignarPlan: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AsignarPlanDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UsuarioAdminDetalle"];
                };
            };
        };
    };
    Admin_asignarRol: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RolPlataformaDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UsuarioAdminDetalle"];
                };
            };
        };
    };
    Auth_google: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GoogleDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SesionVista"];
                };
            };
        };
    };
    Auth_login: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LoginDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SesionVista"];
                };
            };
        };
    };
    Auth_recuperar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RecuperarDto"];
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Auth_reenviar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Auth_refrescar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RefrescarDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SesionVista"];
                };
            };
        };
    };
    Auth_registro: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RegistroDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SesionVista"];
                };
            };
        };
    };
    Auth_restablecer: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RestablecerDto"];
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Auth_salir: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SalirDto"];
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Auth_salirDeTodo: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Auth_verificar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CodigoDto"];
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Barberias_buscar: {
        parameters: {
            query: {
                abiertaAhora?: boolean;
                ciudadId?: number;
                /** @description Sólo las guardadas por el usuario. */
                favoritas?: boolean;
                lat?: number;
                lng?: number;
                orden?: "CERCANIA" | "PUNTAJE" | "RESENAS" | "NOMBRE";
                pagina: number;
                porPagina: number;
                /** @description Nombre, dirección o servicio. */
                q?: string;
                radioKm?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaBarberias"];
                };
            };
        };
    };
    Barberias_crear: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CrearBarberiaDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BarberiaAjustes"];
                };
            };
        };
    };
    Barberias_ficha: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BarberiaFicha"];
                };
            };
        };
    };
    Barberias_baja: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Barberias_actualizar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ActualizarBarberiaDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BarberiaAjustes"];
                };
            };
        };
    };
    Barberias_ajustes: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BarberiaAjustes"];
                };
            };
        };
    };
    Equipo_crear: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CrearBarberoDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EquipoVista"];
                };
            };
        };
    };
    Equipo_quitar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EquipoVista"];
                };
            };
        };
    };
    Equipo_actualizar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ActualizarBarberoDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EquipoVista"];
                };
            };
        };
    };
    Equipo_atenderYo: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EquipoVista"];
                };
            };
        };
    };
    Bloqueos_listar: {
        parameters: {
            query: {
                barberoId?: string;
                desde: string;
                hasta: string;
            };
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BloqueoVista"][];
                };
            };
        };
    };
    Bloqueos_crear: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BloqueoDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BloqueoVista"];
                };
            };
        };
    };
    Bloqueos_borrar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    ChatBarberia_listar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatVista"][];
                };
            };
        };
    };
    ChatBarberia_abrir: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AbrirChatEquipoDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatVista"];
                };
            };
        };
    };
    Barberias_cobro: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfigurarCobroDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BarberiaAjustes"];
                };
            };
        };
    };
    Pagos_listar: {
        parameters: {
            query: {
                estado?: "PENDIENTE" | "APROBADO" | "RECHAZADO" | "REEMBOLSO_PENDIENTE" | "REEMBOLSADO" | "CONTRACARGO";
                pagina: number;
                porPagina: number;
            };
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaCobros"];
                };
            };
        };
    };
    Disponibilidad_dia: {
        parameters: {
            query: {
                /** @description Sin barbero = "cualquiera". */
                barberoId?: string;
                fecha: string;
                /** @description Ids separados por coma. */
                servicioIds: string[];
            };
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CotizacionDia"];
                };
            };
        };
    };
    Disponibilidad_dias: {
        parameters: {
            query: {
                /** @description Sin barbero = "cualquiera". */
                barberoId?: string;
                desde: string;
                dias: number;
                /** @description Ids separados por coma. */
                servicioIds: string[];
            };
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResumenDia"][];
                };
            };
        };
    };
    Equipo_ver: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EquipoVista"];
                };
            };
        };
    };
    Espera_anotar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EsperaDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EsperaVista"][];
                };
            };
        };
    };
    Barberias_guardar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Barberias_quitar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Barberias_horarios: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HorariosDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BarberiaAjustes"];
                };
            };
        };
    };
    Equipo_invitar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InvitarDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EquipoVista"];
                };
            };
        };
    };
    Equipo_cancelar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EquipoVista"];
                };
            };
        };
    };
    Equipo_irme: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Equipo_expulsar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EquipoVista"];
                };
            };
        };
    };
    Equipo_rol: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CambiarRolDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EquipoVista"];
                };
            };
        };
    };
    Resenas_deBarberia: {
        parameters: {
            query: {
                pagina: number;
                porPagina: number;
            };
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaResenas"];
                };
            };
        };
    };
    Resenas_responder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RespuestaDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResenaVista"];
                };
            };
        };
    };
    Resumen_ver: {
        parameters: {
            query: {
                barberoId?: string;
                desde: string;
                hasta: string;
            };
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResumenBarberia"];
                };
            };
        };
    };
    Servicios_listar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServicioVista"][];
                };
            };
        };
    };
    Servicios_crear: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CrearServicioDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServicioVista"];
                };
            };
        };
    };
    Servicios_borrar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Servicios_actualizar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ActualizarServicioDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServicioVista"];
                };
            };
        };
    };
    TurnosBarberia_agenda: {
        parameters: {
            query: {
                barberoId?: string;
                desde: string;
                hasta: string;
            };
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoVista"][];
                };
            };
        };
    };
    TurnosBarberia_cargar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TurnoManualDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    TurnosBarberia_ver: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    TurnosBarberia_ausente: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    TurnosBarberia_asignar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AsignarDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    TurnosBarberia_cancelar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CancelarDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    TurnosBarberia_completar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    TurnosBarberia_confirmar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    TurnosBarberia_disponibilidadPara: {
        parameters: {
            query: {
                barberoId?: string;
                desde: string;
                dias: number;
            };
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DiaDisponible"][];
                };
            };
        };
    };
    TurnosBarberia_proponer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProponerDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    TurnosBarberia_aceptar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    TurnosBarberia_rechazar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    TurnosBarberia_disponibilidad: {
        parameters: {
            query: {
                /** @description Sin barbero = "cualquiera". */
                barberoId?: string;
                fecha: string;
                /** @description Ids separados por coma. */
                servicioIds: string[];
            };
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CotizacionDia"];
                };
            };
        };
    };
    TurnosBarberia_pendientes: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                barberiaId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoVista"][];
                };
            };
        };
    };
    Chat_mios: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatVista"][];
                };
            };
        };
    };
    Chat_abrir: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AbrirChatDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatVista"];
                };
            };
        };
    };
    Chat_ocultar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Chat_bloquear: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatVista"];
                };
            };
        };
    };
    Chat_desbloquear: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChatVista"];
                };
            };
        };
    };
    Chat_leer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Chat_mensajes: {
        parameters: {
            query?: {
                /** @description Trae los 30 anteriores a esta fecha; sin ella, los más nuevos. */
                antesDe?: string;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MensajesVista"];
                };
            };
        };
    };
    Chat_enviar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MensajeDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MensajesVista"];
                };
            };
        };
    };
    Espera_mias: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EsperaVista"][];
                };
            };
        };
    };
    Espera_quitar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Imagenes_subir: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": {
                    /** Format: binary */
                    imagen: string;
                };
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EnlaceVista"];
                };
            };
        };
    };
    Invitaciones_recibidas: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InvitacionRecibida"][];
                };
            };
        };
    };
    Invitaciones_aceptar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InvitacionRecibida"];
                };
            };
        };
    };
    Invitaciones_rechazar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InvitacionRecibida"];
                };
            };
        };
    };
    Invitaciones_porToken: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InvitacionRecibida"];
                };
            };
        };
    };
    Invitaciones_aceptarEnlace: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InvitacionRecibida"];
                };
            };
        };
    };
    Notificaciones_listar: {
        parameters: {
            query: {
                pagina: number;
                porPagina: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaNotificaciones"];
                };
            };
        };
    };
    Notificaciones_leer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Notificaciones_contador: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContadorVista"];
                };
            };
        };
    };
    Notificaciones_registrar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DispositivoDto"];
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Notificaciones_leerTodas: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Pagos_estado: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CuentaMpVista"];
                };
            };
        };
    };
    Pagos_desconectar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Pagos_conectar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DestinoDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EnlaceVista"];
                };
            };
        };
    };
    Planes_publicos: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PlanVista"][];
                };
            };
        };
    };
    Planes_contratar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EnlaceVista"];
                };
            };
        };
    };
    Planes_mio: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SuscripcionVista"];
                };
            };
        };
    };
    Planes_ordenes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OrdenVista"][];
                };
            };
        };
    };
    Planes_verificar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SuscripcionVista"];
                };
            };
        };
    };
    Resenas_borrar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Resenas_mias: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MisResenas"];
                };
            };
        };
    };
    Turnos_mios: {
        parameters: {
            query: {
                pagina: number;
                porPagina: number;
                vista?: "PROXIMOS" | "HISTORIAL";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaTurnos"];
                };
            };
        };
    };
    Turnos_reservar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReservarDto"];
            };
        };
        responses: {
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    Turnos_ver: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    Turnos_cancelar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CancelarDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    Turnos_disponibilidad: {
        parameters: {
            query: {
                barberoId?: string;
                desde: string;
                dias: number;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DiaDisponible"][];
                };
            };
        };
    };
    Pagos_pagar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DestinoDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EnlaceVista"];
                };
            };
        };
    };
    Pagos_verificar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    Turnos_aceptar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    Turnos_rechazar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    Turnos_reprogramar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProponerDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnoDetalle"];
                };
            };
        };
    };
    Resenas_opinar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ResenaDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResenaVista"];
                };
            };
        };
    };
    Ubicaciones_buscar: {
        parameters: {
            query: {
                q: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DireccionVista"][];
                };
            };
        };
    };
    Ubicaciones_inverso: {
        parameters: {
            query: {
                lat: number;
                lng: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DireccionInversaVista"];
                };
            };
        };
    };
    Ubicaciones_paises: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LugarVista"][];
                };
            };
        };
    };
    Ubicaciones_provincias: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LugarVista"][];
                };
            };
        };
    };
    Ubicaciones_ciudades: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LugarVista"][];
                };
            };
        };
    };
    Usuarios_perfil: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PerfilVista"];
                };
            };
        };
    };
    Usuarios_eliminar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EliminarCuentaDto"];
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    Usuarios_actualizar: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ActualizarPerfilDto"];
            };
        };
        responses: {
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PerfilVista"];
                };
            };
        };
    };
    Usuarios_cambiarPassword: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CambiarPasswordDto"];
            };
        };
        responses: {
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
}
