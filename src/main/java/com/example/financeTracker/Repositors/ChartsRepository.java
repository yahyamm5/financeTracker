package com.example.financeTracker.Repositors;

import com.example.financeTracker.moduls.Charts;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ChartsRepository extends JpaRepository<Charts, Integer> {

}
