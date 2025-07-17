<?php

namespace App\Entity;

use App\Repository\TablesRepository;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: TablesRepository::class)]
class Tables
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column]
    private ?int $num_table = null;

    #[ORM\Column]
    private ?int $capacity = null;

    #[ORM\Column]
    private ?bool $availability = null;

    #[ORM\OneToOne(mappedBy: 'bookings_tables', cascade: ['persist', 'remove'])]
    private ?Bookings $bookings_table = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getNumTable(): ?int
    {
        return $this->num_table;
    }

    public function setNumTable(int $num_table): static
    {
        $this->num_table = $num_table;

        return $this;
    }

    public function getCapacity(): ?int
    {
        return $this->capacity;
    }

    public function setCapacity(int $capacity): static
    {
        $this->capacity = $capacity;

        return $this;
    }

    public function isAvailability(): ?bool
    {
        return $this->availability;
    }

    public function setAvailability(bool $availability): static
    {
        $this->availability = $availability;

        return $this;
    }

    public function getBookingsTable(): ?Bookings
    {
        return $this->bookings_table;
    }

    public function setBookingsTable(?Bookings $bookings_table): static
    {
        // unset the owning side of the relation if necessary
        if ($bookings_table === null && $this->bookings_table !== null) {
            $this->bookings_table->setBookingsTables(null);
        }

        // set the owning side of the relation if necessary
        if ($bookings_table !== null && $bookings_table->getBookingsTables() !== $this) {
            $bookings_table->setBookingsTables($this);
        }

        $this->bookings_table = $bookings_table;

        return $this;
    }
}
