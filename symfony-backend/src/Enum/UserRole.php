<?php

namespace App\Enum;

enum UserRole: string {
    case GUEST = 'invitado';
    case USER = 'usuario';
    case ADMIN = 'administrador';
}