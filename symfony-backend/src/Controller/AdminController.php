<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

final class AdminController extends AbstractController
{
    #[Route('/api/admin-panel', name: 'api_admin_panel', methods: ['GET'])]
    #[IsGranted('ROLE_ADMIN')]
    public function adminPanel(): JsonResponse
    {
        $user = $this->getUser();

        return $this->json([
            'message' => 'Bienvenido al panel de administrador',
            'admin' => [
                'id' => $user->getId(),
                'name' => $user->getName(),
                'mail' => $user->getUserIdentifier(),
                'roles' => $user->getRoles(),
            ]
        ]);
    }

}
