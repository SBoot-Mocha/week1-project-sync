package com.crudzaso.projectsync.repository;

import com.crudzaso.projectsync.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

    List<Project> findByStatus(String status);
    List<Project> findByResponsiblePerson(String responsiblePerson);
    Optional<Project> findByName(String name);
    boolean existsByName(String name);
}