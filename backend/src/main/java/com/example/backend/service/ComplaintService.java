
package com.example.backend.service;

import com.example.backend.entity.Complaint;
import com.example.backend.repository.ComplaintRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ComplaintService {

    @Autowired
    private ComplaintRepository complaintRepository;

    // Create new complaint
    public Complaint createComplaint(Complaint complaint) {
        complaint.setStatus("pending");
        return complaintRepository.save(complaint);
    }

    // Get all complaints
    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    // Get complaint by ID
    public Complaint getComplaintById(Long id) {
        return complaintRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Complaint not found with id: " + id));
    }

    // Update complaint
    public Complaint updateComplaint(Long id, Complaint complaint) {
        Complaint existingComplaint = getComplaintById(id);

        existingComplaint.setName(complaint.getName());
        existingComplaint.setAddress(complaint.getAddress());
        existingComplaint.setZone(complaint.getZone());
        existingComplaint.setComplaintType(complaint.getComplaintType());
        existingComplaint.setPhoneNumber(complaint.getPhoneNumber());
        existingComplaint.setEmailAddress(complaint.getEmailAddress());

        if (complaint.getStatus() != null) {
            updateComplaintStatus(id, complaint.getStatus());
        }

        return complaintRepository.save(existingComplaint);
    }

    // Update complaint status
    public Complaint updateComplaintStatus(Long id, String status) {

        if (!status.equals("pending")
                && !status.equals("accepted")
                && !status.equals("rejected")) {
            throw new IllegalArgumentException("Invalid complaint status");
        }

        Complaint complaint = getComplaintById(id);
        complaint.setStatus(status);

        return complaintRepository.save(complaint);
    }

    // Delete complaint
    public void deleteComplaint(Long id) {
        complaintRepository.deleteById(id);
    }
}
