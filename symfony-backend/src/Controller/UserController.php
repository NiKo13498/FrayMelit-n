<?php


namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class UserController extends AbstractController
{
    #[Route('/api/user-info', name: 'api_me', methods: ['GET'])]
    #[IsGranted('IS_AUTHENTICATED_FULLY')]
    public function me(): JsonResponse
    {
        $user = $this->getUser();

        return $this->json([
            'id' => $user->getId(),
            'mail' => $user->getUserIdentifier(),
            'roles' => $user->getRoles(),
        ]);
    }

    // Solo usuarios registrados (ROLE_USER) pueden acceder al panel de usuario
    #[Route('/api/user-role', name: 'api_user_panel', methods: ['GET'])]
    #[IsGranted('ROLE_USER')]
    public function userPanel(): JsonResponse
    {
        $user = $this->getUser();

        // Aquí puedes agregar más info específica para usuarios registrados
        return $this->json([
            'message' => 'Bienvenido al panel de usuario',
            'user' => [
                'id' => $user->getId(),
                'name' => $user->getName(),
                'mail' => $user->getUserIdentifier(),
            ]
        ]);
    }

    // Para que los guests solo puedan hacer reservas, podrías tener un endpoint separado
    #[Route('/api/booking', name: 'api_reservas', methods: ['POST'])]
    #[IsGranted('IS_AUTHENTICATED_FULLY')]
    public function makeReservation(): JsonResponse
    {
        $user = $this->getUser();

        // Aquí va la lógica para crear reserva,
        // invitados (guests) y usuarios registrados pueden reservar

        return $this->json([
            'message' => 'Reserva creada con éxito',
            'userRole' => $user->getRoles(),
        ]);
    }
}

