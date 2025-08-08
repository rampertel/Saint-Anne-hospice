from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import News, Event, Subscriber
from .serializers import NewsSerializer, EventSerializer, SubscriberSerializer
from django.core.mail import send_mass_mail
from django.conf import settings

class NewsViewSet(viewsets.ModelViewSet):
    queryset = News.objects.all().order_by('-date_published')
    serializer_class = NewsSerializer
    

class EventViewSet(viewsets.ModelViewSet):
    queryset = Event.objects.all().order_by('-date')
    serializer_class = EventSerializer
    

class SubscriberViewSet(viewsets.ModelViewSet):
    queryset = Subscriber.objects.all()
    serializer_class = SubscriberSerializer
    http_method_names = ['post']  # Only allow POST for subscriptions
    

@api_view(['POST'])
def notify_subscribers(request):
    # Admin endpoint to send emails to all subscribers
    subject = request.data.get('subject')
    message = request.data.get('message')
    subscribers = Subscriber.objects.all()
    emails = [
        (subject, message, settings.EMAIL_HOST_USER, [subscriber.email])
        for subscriber in subscribers
    ]
    send_mass_mail(emails, fail_silently=False)
    return Response({"message": "Emails sent successfully"})
