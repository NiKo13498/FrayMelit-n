<?php

namespace App\Entity;

use App\Repository\UsersRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use App\Enum\UserRole;
use Symfony\Component\Security\Core\User\UserInterface;
use Symfony\Component\Security\Core\User\PasswordAuthenticatedUserInterface;

#[ORM\Entity(repositoryClass: UsersRepository::class)]
class Users implements UserInterface, PasswordAuthenticatedUserInterface
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    private ?string $name = null;

    #[ORM\Column(length: 255)]
    private ?string $mail = null;

    #[ORM\Column(length: 20)]
    private ?string $phone_number = null;
    
    #[ORM\Column(length: 255, nullable: true)]
    private ?string $password = null;

    #[ORM\Column(type: Types::DATETIME_MUTABLE)]
    private ?\DateTimeInterface $register_date = null;

    #[ORM\Column(enumType: UserRole::class)]
    private ?UserRole $roles = null;

    /**
     * @var Collection<int, Bookings>
     */
    #[ORM\OneToMany(targetEntity: Bookings::class, mappedBy: 'id_user')]
    private Collection $user_bookings;

    public function __construct()
    {
        $this->user_bookings = new ArrayCollection();
        $this->roles = UserRole::USER;
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getName(): ?string
    {
        return $this->name;
    }

    public function setName(string $name): static
    {
        $this->name = $name;

        return $this;
    }

    public function getMail(): ?string
    {
        return $this->mail;
    }

    public function setMail(string $mail): static
    {
        $this->mail = $mail;

        return $this;
    }

    public function getPassword(): ?string
    {
        return $this->password;
    }

    public function setPassword(?string $password): static
    {
        $this->password = $password;

        return $this;
    }

    public function getRegisterDate(): ?\DateTimeInterface
    {
        return $this->register_date;
    }

    public function setRegisterDate(\DateTimeInterface $register_date): static
    {
        $this->register_date = $register_date;

        return $this;
    }

    public function getPhoneNumber(): ?string
    {
        return $this->phone_number;
    }

    public function setPhoneNumber(string $phone_number): static
    {
        $this->phone_number = $phone_number;

        return $this;
    }

    public function getRolesEnum(): ?UserRole
    {
        return $this->roles;
    }

    public function setRolesEnum(UserRole $roles): static
    {
        $this->roles = $roles;
        return $this;
    }

    public function getRoles(): array
    {
        return match ($this->roles) {
            UserRole::ADMIN => ['ROLE_ADMIN'],
            UserRole::USER => ['ROLE_USER'],
            UserRole::GUEST => ['ROLE_GUEST'],
            default => [],
        };
    }


    /**
     * @return Collection<int, Bookings>
     */
    public function getUserBookings(): Collection
    {
        return $this->user_bookings;
    }

    public function addUserBooking(Bookings $userBooking): static
    {
        if (!$this->user_bookings->contains($userBooking)) {
            $this->user_bookings->add($userBooking);
            $userBooking->setIdUser($this);
        }

        return $this;
    }

    public function removeUserBooking(Bookings $userBooking): static
    {
        if ($this->user_bookings->removeElement($userBooking)) {
            // set the owning side to null (unless already changed)
            if ($userBooking->getIdUser() === $this) {
                $userBooking->setIdUser(null);
            }
        }

        return $this;
    }

    public function getUserIdentifier(): string
   {
       return (string) $this->mail;
   }

   public function eraseCredentials(): void
   {
       
   }
}
