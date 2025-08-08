from django.db import models
from django.core.mail import EmailMessage
from django.conf import settings

class News(models.Model):
    title = models.CharField(max_length=200)
    date_published = models.DateField()
    publisher = models.CharField(max_length=100)
    description = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def _str_(self):
        return self.title

class Event(models.Model):
    title = models.CharField(max_length=200)
    date = models.DateField()
    publisher = models.CharField(max_length=100)
    description = models.TextField()
    image = models.ImageField(upload_to='events/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def _str_(self):
        return self.title

class Subscriber(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        is_new = self._state.adding
        super().save(*args, **kwargs)
        if is_new:
            # Admin notification email with Reply-To set to subscriber's email
            admin_email = EmailMessage(
                subject='New Subscriber to Saint Anna Hospice and community services',
                body=f'Hello Anna, 👋 \n\nA new member has subscribed!\nName: {self.name}\nEmail: {self.email}',
                from_email=settings.EMAIL_HOST_USER,  # Admin's email
                to=[settings.EMAIL_HOST_USER],  # Admin's email
                reply_to=[self.email],  # Subscriber's email for replies
            )
            admin_email.send(fail_silently=False)

            # Welcome email to the subscriber
            welcome_email = EmailMessage(
                subject='Welcome to Saint Anna Hospice and Community Services!',
                body=(
                    f'Dear {self.name},\n\n'
                    'Thank you for subscribing to Saint Anna Hospice and Community Services! '
                    'We are thrilled to have you join our community dedicated to providing compassionate palliative care and support. '
                    'You will receive updates about our latest news, events, and ways to get involved.\n\n'
                    'If you have any questions, feel free to reach out to us at info@saintanna.org.\n\n'
                    'Warm regards,\n'
                    'The Saint Anna Hospice Team'
                ),
                from_email=settings.EMAIL_HOST_USER,  # Admin's email
                to=[self.email],  # Subscriber's email
            )
            welcome_email.send(fail_silently=False)

    def _str_(self):
        return self.name