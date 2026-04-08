package com.taskprioritizer.web.repository;

import com.taskprioritizer.web.model.Task;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task, Long> {
}
