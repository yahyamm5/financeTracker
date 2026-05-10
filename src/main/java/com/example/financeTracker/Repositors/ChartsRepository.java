package com.example.financeTracker.Repositors;

import com.example.financeTracker.moduls.Account;
import com.example.financeTracker.moduls.Charts;
import com.example.financeTracker.moduls.Users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ChartsRepository extends JpaRepository<Charts, Integer> {
    List<Charts> findAllChartsByAccount(Account account);
}
