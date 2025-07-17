<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Doctrine\ORM\EntityManagerInterface;
use App\Entity\Users;
use App\Enum\UserRole;

final class AuthController extends AbstractController
{
    #[Route('/api/register', name: 'api_register', methods: ['POST'])]
    public function register(
        Request $request,
        UserPasswordHasherInterface $passwordHasher,
        EntityManagerInterface $em
    ): JsonResponse {
        $data = json_decode($request->getContent(), true);

        // Validar campos requeridos
        if (!isset($data['name'], $data['mail'], $data['phone_number'], $data['password'])) {
            return $this->json(['error' => 'Faltan campos obligatorios'], 400);
        }

        $user = new Users();
        $user->setName($data['name']);
        $user->setMail($data['mail']);
        $user->setPhoneNumber($data['phone_number']);
        $user->setRegisterDate(new \DateTime()); // Se asigna la fecha actual

        $hashedPassword = $passwordHasher->hashPassword($user, $data['password']);
        $user->setPassword($hashedPassword);

        $user->setRolesEnum(UserRole::USER); // Rol por defecto

        $em->persist($user);
        $em->flush();

        return $this->json(['message' => 'Usuario registrado correctamente'], 201);
    }
}