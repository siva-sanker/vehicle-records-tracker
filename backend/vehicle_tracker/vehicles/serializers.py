from rest_framework import serializers
from .models import Vehicle

class VehicleSerializer(serializers.ModelSerializer):
  class Meta:
    model=Vehicle
    fields=['name','brand','model','fuel_type','registration_number']
    read_only_files=['user']