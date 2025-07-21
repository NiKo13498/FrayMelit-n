<?php

namespace App\DataFixtures;

use App\Entity\Users;
use App\Enum\UserRole;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

class AdminUserFixture extends Fixture
{
    private UserPasswordHasherInterface $passwordHasher;

    public function __construct(UserPasswordHasherInterface $passwordHasher)
    {
        $this->passwordHasher = $passwordHasher;
    }

    public function load(ObjectManager $manager): void
    {
        $admin = new Users();
        $admin->setName('Admin');
        $admin->setMail('admin@fraymeliton.com');
        $admin->setPhoneNumber('0000000000');
        $admin->setRegisterDate(new \DateTime());
        $admin->setRolesEnum(UserRole::ADMIN);

        // Hashear contraseña
        $hashedPassword = $this->passwordHasher->hashPassword($admin, 'admin1234');
        $admin->setPassword($hashedPassword);

        $manager->persist($admin);
        $manager->flush();
    }
}

