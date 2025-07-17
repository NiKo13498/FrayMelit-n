<?php

namespace App\Enum;

enum BookingStatus: string 
{
    case PENDING = 'pendiente';
    case ACCEPTED ='aceptada';
    case CANCELED = 'cancelada';
    case EXPIRED = 'vencida';
}