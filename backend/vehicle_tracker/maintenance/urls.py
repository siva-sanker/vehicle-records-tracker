# servicerecords/urls.py
from django.urls import path
from .views import ServiceRecordListCreateView, ServiceRecordDetailView

urlpatterns = [
    path('', ServiceRecordListCreateView.as_view()),
    path('<int:pk>/', ServiceRecordDetailView.as_view()),
]