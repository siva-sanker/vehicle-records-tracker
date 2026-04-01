from django.db import models
from django.conf import settings

User=settings.AUTH_USER_MODEL

class Vehicle(models.Model):
  class Fueltype(models.TextChoices):
    PETROL='petrol','Petrol',
    DIESEL='diesel','Diesel',
    ELECTRIC='electric','Electric'
  user=models.ForeignKey(User,on_delete=models.CASCADE)
  name=models.CharField(max_length=100,blank=True,null=True)
  brand=models.CharField(max_length=100,blank=True,null=True)
  model=models.CharField(max_length=100,blank=True,null=True)
  fuel_type=models.CharField(max_length=20,choices=Fueltype.choices,blank=True,null=True)
  registration_number=models.CharField(max_length=50,unique=True,blank=True,null=True)

  def __str__(self):
    return self.registration_number.upper()
  
class Expenses(models.Model):
  vehicle=models.ForeignKey('vehicles.Vehicle',on_delete=models.CASCADE)
  total_service_cost=models.FloatField(blank=True,null=True)
  total_fuel_cost=models.FloatField(blank=True,null=True)
  total_repair_cost=models.FloatField(blank=True,null=True)

