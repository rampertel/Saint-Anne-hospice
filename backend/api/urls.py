from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import NewsViewSet, EventViewSet, SubscriberViewSet, notify_subscribers

router = DefaultRouter()
router.register(r'news', NewsViewSet)
router.register(r'events', EventViewSet)
router.register(r'subscribers', SubscriberViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('notify/', notify_subscribers, name='notify_subscribers'),
]

