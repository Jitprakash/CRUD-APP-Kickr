package com.life_os.life_os_backend;

import com.life_os.life_os_backend.entity.Task;
import com.life_os.life_os_backend.entity.User;
import com.life_os.life_os_backend.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;

@SpringBootTest
public class SimpleUserAddTest {

    @Autowired
    private UserRepository userRepository;

    @Test
    public void testCreateUser(){
        User user = userRepository.insert(User.builder()
                        .name("jit")
                        .email("jit@email.com")
                        .password("1234567")
                .build());

        IO.println(user);
    }

    @Test
    public void addTaskToUser(){
        User user = userRepository.findByEmail("jit@email.com").orElseThrow();
        Task task = Task.builder()
                .title("Goal1")
                .desc("desc1")
                .build();
        user.getTask().add(task);

        IO.println(userRepository.save(user));
    }

}
