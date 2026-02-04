package com.life_os.life_os_backend.controller;

import com.life_os.life_os_backend.dto.UserDTO;
import com.life_os.life_os_backend.entity.Task;
import com.life_os.life_os_backend.entity.User;
import com.life_os.life_os_backend.security.JwtUtil;
import com.life_os.life_os_backend.service.TaskService;
import com.life_os.life_os_backend.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final TaskService taskService;
    private final JwtUtil jwtUtil;

    @Autowired
    public UserController(UserService userService, TaskService taskService, JwtUtil jwtUtil) {
        this.userService = userService;
        this.taskService = taskService;
        this.jwtUtil = jwtUtil;
    }

    private String getUserIdFromRequest(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            if (jwtUtil.validateToken(token)) {
                return jwtUtil.extractUserId(token);
            }
        }
        throw new RuntimeException("Invalid or missing JWT token");
    }


    @GetMapping("/")
    public ResponseEntity<UserDTO> getUser(HttpServletRequest request){
        String userId = getUserIdFromRequest(request);
        User user = userService.getUserById(userId);

        UserDTO userDTO = UserDTO.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .build();
        return ResponseEntity.ok(userDTO);
    }


    @GetMapping("/tasks")
    public ResponseEntity<List<Task>> getAllTasks(HttpServletRequest request){
        String userId = getUserIdFromRequest(request);
        List<Task> tasks = taskService.getAllTaskByUserId(userId);
        return ResponseEntity.ok(tasks);
    }


    @PostMapping("/task")
    public ResponseEntity<List<Task>> addTask(HttpServletRequest request, @RequestBody Task task){
        String userId = getUserIdFromRequest(request);
        List<Task> tasks = taskService.addTaskToUserById(userId, task);
        return ResponseEntity.ok(tasks);
    }

    @PutMapping("/task/{taskId}")
    public ResponseEntity<List<Task>> updateTask(HttpServletRequest request,
                                                 @PathVariable String taskId,
                                                 @RequestBody Task task){
        String userId = getUserIdFromRequest(request);
        List<Task> tasks = taskService.updateTaskByUserId(userId, taskId, task);
        return ResponseEntity.ok(tasks);
    }

    @DeleteMapping("/task/{taskId}")
    public ResponseEntity<List<Task>> deleteTask(HttpServletRequest request,
                                                 @PathVariable String taskId){
        String userId = getUserIdFromRequest(request);
        List<Task> tasks = taskService.deleteTaskByUserId(userId, taskId);
        return ResponseEntity.ok(tasks);
    }
}
