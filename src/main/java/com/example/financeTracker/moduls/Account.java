package com.example.financeTracker.moduls;


import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;


import java.util.ArrayList;
import java.util.List;

@Entity(name = "Account")
@Table(name = "Account")
public class Account {
    @SequenceGenerator(
            name = "Account_sequence",
            sequenceName = "Account_sequence",
            allocationSize = 1
    )
    @GeneratedValue(
            strategy = GenerationType.SEQUENCE,
            generator = "Account_sequence"
    )
    @Column(name = "AccountId", nullable = false, unique = true)
    @Id
    private Integer AccountId;
    @Column(name = "credit")
    private double credit;
    @ManyToOne
    @JoinColumn(name = "UserId", nullable = false)
    @JsonBackReference
    private Users user;
    @OneToMany(mappedBy = "account", cascade = CascadeType.ALL)
    @JsonManagedReference
    private List<Charts> charts = new ArrayList<>();

    public Account(double credit, Users user) {
        this.credit = credit;
        this.user = user;
    }
    public Account() {
    }

    public Integer getAccountId() {
        return AccountId;
    }

    public void setAccountId(Integer accountId) {
        AccountId = accountId;
    }

    public double getCredit() {
        return credit;
    }

    public void setCredit(double credit) {
        this.credit = credit;
    }

    public Users getUser() {
        return user;
    }

    public void setUser(Users user) {
        this.user = user;
    }

    public List<Charts> getCharts() {
        return charts;
    }

    public void setCharts(List<Charts> charts) {
        this.charts = charts;
    }

    @Override
    public String toString() {
        return "Account{" +
                "AccountId=" + AccountId +
                ", credit=" + credit +
                '}';
    }

}
