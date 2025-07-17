<?php

namespace App\Entity;

use App\Repository\BookingsRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use App\Enum\BookingStatus;
use App\Entity\Tables;
use App\Entity\Users;

#[ORM\Entity(repositoryClass: BookingsRepository::class)]
class Bookings
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(type: Types::DATETIME_MUTABLE)]
    private ?\DateTimeInterface $date_time_booking = null;

    #[ORM\Column]
    private ?int $num_people = null;

    #[ORM\Column(enumType: BookingStatus::class)]
    private ?BookingStatus $booking_status = null;

    #[ORM\Column(type: Types::TEXT, nullable: true)]
    private ?string $comments = null;

    #[ORM\ManyToOne(inversedBy: 'user_bookings')]
    private ?Users $id_user = null;

    #[ORM\OneToOne(inversedBy: 'bookings_table', cascade: ['persist', 'remove'])]
    private ?Tables $bookings_tables = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getDateTimeBooking(): ?\DateTimeInterface
    {
        return $this->date_time_booking;
    }

    public function setDateTimeBooking(\DateTimeInterface $date_time_booking): static
    {
        $this->date_time_booking = $date_time_booking;

        return $this;
    }

    public function getNumPeople(): ?int
    {
        return $this->num_people;
    }

    public function setNumPeople(int $num_people): static
    {
        $this->num_people = $num_people;

        return $this;
    }

    public function getBookingStatus(): ?BookingStatus
    {
        return $this->booking_status;
    }

    public function setBookingStatus(BookingStatus $booking_status): static
    {
        $this->booking_status = $booking_status;

        return $this;
    }

    public function getComments(): ?string
    {
        return $this->comments;
    }

    public function setComments(?string $comments): static
    {
        $this->comments = $comments;

        return $this;
    }

    public function getIdUser(): ?users
    {
        return $this->id_user;
    }

    public function setIdUser(?users $id_user): static
    {
        $this->id_user = $id_user;

        return $this;
    }

    public function getBookingsTables(): ?tables
    {
        return $this->bookings_tables;
    }

    public function setBookingsTables(?tables $bookings_tables): static
    {
        $this->bookings_tables = $bookings_tables;

        return $this;
    }
}
