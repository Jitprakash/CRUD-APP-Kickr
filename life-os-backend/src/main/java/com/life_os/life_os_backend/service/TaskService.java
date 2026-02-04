package com.life_os.life_os_backend.service;

import com.life_os.life_os_backend.entity.Task;
import com.life_os.life_os_backend.entity.User;
import com.life_os.life_os_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class TaskService {

    @Autowired
    private UserRepository userRepository;

    public List<Task> getAllTaskByUserId(String userId){
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getTask();
    }

    public List<Task> addTaskToUserById(String userId, Task task){
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        task.setId(UUID.randomUUID().toString());
        user.getTask().add(task);

        User updatedUser = userRepository.save(user);
        return updatedUser.getTask();
    }

    public List<Task> updateTaskByUserId(String userId, String taskId, Task updatedTask) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Task> tasks = user.getTask();

        int index = -1;
        for (int i = 0; i < tasks.size(); i++) {
            if (tasks.get(i).getId().equals(taskId)) {
                index = i;
                break;
            }
        }

        if (index == -1) throw new RuntimeException("Task not found");

        updatedTask.setId(taskId);
        tasks.set(index, updatedTask);

        User updatedUser = userRepository.save(user);
        return updatedUser.getTask();
    }

    public List<Task> deleteTaskByUserId(String userId, String taskId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        boolean removed = user.getTask().removeIf(t -> t.getId().equals(taskId));
        if (!removed) throw new RuntimeException("Task not found");

        User updatedUser = userRepository.save(user);
        return updatedUser.getTask();
    }

}
