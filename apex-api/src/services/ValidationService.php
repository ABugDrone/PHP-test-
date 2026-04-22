<?php

namespace Apex\Services;

class ValidationService
{
    public static function validateAppointment(array $data): array
    {
        $errors = [];

        if (empty($data['fullName']) || strlen($data['fullName']) < 2) {
            $errors['fullName'] = 'Name must be at least 2 characters';
        }

        if (empty($data['phone']) || !preg_match('/^(\+234|0)[789]\d{9}$/', $data['phone'])) {
            $errors['phone'] = 'Invalid Nigerian phone number';
        }

        if (empty($data['state'])) {
            $errors['state'] = 'State is required';
        }

        if (empty($data['lga'])) {
            $errors['lga'] = 'LGA is required';
        }

        if (empty($data['date'])) {
            $errors['date'] = 'Date is required';
        }

        if (empty($data['time'])) {
            $errors['time'] = 'Time is required';
        }

        return $errors;
    }

    public static function sanitize(string $input): string
    {
        return htmlspecialchars(strip_tags(trim($input)), ENT_QUOTES, 'UTF-8');
    }
}
