<?php

namespace App\Entity;

use App\Repository\CoursesCategoriesRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity(repositoryClass: CoursesCategoriesRepository::class)]
class CoursesCategories
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 255)]
    private ?string $category_name = null;

    /**
     * @var Collection<int, courses>
     */
    #[ORM\OneToMany(targetEntity: courses::class, mappedBy: 'id_course_category')]
    private Collection $id_course_category;

    public function __construct()
    {
        $this->id_course_category = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getCategoryName(): ?string
    {
        return $this->category_name;
    }

    public function setCategoryName(string $category_name): static
    {
        $this->category_name = $category_name;

        return $this;
    }

    /**
     * @return Collection<int, courses>
     */
    public function getIdCourseCategory(): Collection
    {
        return $this->id_course_category;
    }

    public function addIdCourseCategory(courses $idCourseCategory): static
    {
        if (!$this->id_course_category->contains($idCourseCategory)) {
            $this->id_course_category->add($idCourseCategory);
            $idCourseCategory->setIdCourseCategory($this);
        }

        return $this;
    }

    public function removeIdCourseCategory(courses $idCourseCategory): static
    {
        if ($this->id_course_category->removeElement($idCourseCategory)) {
            // set the owning side to null (unless already changed)
            if ($idCourseCategory->getIdCourseCategory() === $this) {
                $idCourseCategory->setIdCourseCategory(null);
            }
        }

        return $this;
    }
}
