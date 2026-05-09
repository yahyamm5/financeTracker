package com.example.financeTracker.moduls;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;


@Entity(name = "Charts")
@Table(name = "Charts")
public class Charts {
    @SequenceGenerator(
            name = "Charts_sequence",
            sequenceName = "Charts_sequence",
            allocationSize = 1
    )
    @GeneratedValue(
            strategy = GenerationType.SEQUENCE,
            generator = "Charts_sequence"
    )
    @Column(name = "ChartId", nullable = false, unique = true)
    @Id
    private Integer ChartId;
    @Column(name = "Amount", nullable = false)
    private double Amount;
    @Column(name = "TName", nullable = false)
    private String TName;
    @Column(name = "Description", nullable = true)
    private String Description;
    @ManyToOne
    @JoinColumn(name = "account_id", nullable = true)
    @JsonBackReference
    private Account account;

    public Charts(double amount, String TName, String description) {
        Amount = amount;
        this.TName = TName;
        Description = description;
    }
    public Charts() {
    }

    public Integer getChartId() {
        return ChartId;
    }

    public void setChartId(Integer chartId) {
        ChartId = chartId;
    }

    public double getAmount() {
        return Amount;
    }

    public void setAmount(double amount) {
        Amount = amount;
    }

    public String getTName() {
        return TName;
    }

    public void setTName(String TName) {
        this.TName = TName;
    }

    public String getDescription() {
        return Description;
    }

    public void setDescription(String description) {
        Description = description;
    }

    public Account getAccount() {
        return account;
    }

    public void setAccount(Account account) {
        this.account = account;
    }

    @Override
    public String toString() {
        return "Charts{" +
                "ChartId=" + ChartId +
                ", Amount=" + Amount +
                ", TName='" + TName + '\'' +
                ", Description='" + Description + '\'' +
                '}';
    }
}
