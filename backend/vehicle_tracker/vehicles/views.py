from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from .models import Vehicle
from .serializers import VehicleSerializer

class VehicleListCreateView(APIView):
  permission_classes = [permissions.IsAuthenticated]

  def get(self, request):
    vehicles = Vehicle.objects.filter(user=request.user)
    serializer = VehicleSerializer(vehicles, many=True)
    return Response(serializer.data)

  def post(self, request):
    serializer = VehicleSerializer(data=request.data)
    if serializer.is_valid():
      serializer.save(user=request.user)
      return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
  
class VehicleDetailView(APIView):
  permission_classes = [permissions.IsAuthenticated]

  def get_object(self, pk, user):
    try:
      return Vehicle.objects.get(pk=pk, user=user)
    except Vehicle.DoesNotExist:
        return None
    
  def get(self, request, pk):
      vehicle = self.get_object(pk, request.user)
      if not vehicle:
        return Response({"error": "Vehicle not found"}, status=404)

      serializer = VehicleSerializer(vehicle)
      return Response(serializer.data)
  
  def put(self, request, pk):
    vehicle = self.get_object(pk, request.user)
    print('vehicle',vehicle)
    if not vehicle:
      return Response({"error": "Vehicle not found"}, status=404)

    serializer = VehicleSerializer(vehicle, data=request.data)
    if serializer.is_valid():
      serializer.save(user=request.user)
      return Response(serializer.data)
    return Response(serializer.errors, status=400)
  
  def patch(self, request, pk):
    vehicle = self.get_object(pk, request.user)
    if not vehicle:
      return Response({"error": "Vehicle not found"}, status=404)

    serializer = VehicleSerializer(vehicle, data=request.data, partial=True)
    if serializer.is_valid():
      serializer.save(user=request.user)
      return Response(serializer.data)
    return Response(serializer.errors, status=400)
  
  def delete(self, request, pk):
    vehicle = self.get_object(pk, request.user)
    if not vehicle:
      return Response({"error": "Vehicle not found"}, status=404)

    vehicle.delete()
    return Response({"message": "Vehicle deleted successfully"}, status=204)